import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { authenticator } from 'otplib';
import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';
import { AuditService } from '../audit/audit.service';
import { randomToken, sha256 } from '../common/crypto.util';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly rbac: RbacService,
    private readonly audit: AuditService,
  ) {}

  async login(
    email: string,
    password: string,
    opts: {
      mfaCode?: string;
      ipAddress?: string;
      userAgent?: string;
    },
  ) {
    const user = await this.prisma.dxpUser.findUnique({
      where: { email: email.toLowerCase().trim() },
      include: { mfaSecret: true },
    });

    // Constant-ish failure message
    const invalid = () =>
      new UnauthorizedException('Invalid email or password');

    if (!user || !user.isActive) throw invalid();

    const ok = await argon2.verify(user.passwordHash, password);
    if (!ok) {
      await this.audit.record({
        actorId: user.id,
        action: 'auth.login_failed',
        entityType: 'dxp_user',
        entityId: user.id,
        ipAddress: opts.ipAddress,
        userAgent: opts.userAgent,
      });
      throw invalid();
    }

    const mfaRequired =
      user.mfaEnabled &&
      this.config.get('MFA_ENFORCE') === 'true' &&
      !!user.mfaSecret?.verified;

    if (mfaRequired) {
      if (!opts.mfaCode) {
        throw new UnauthorizedException({
          message: 'MFA code required',
          code: 'MFA_REQUIRED',
        });
      }
      const valid = authenticator.check(
        opts.mfaCode,
        user.mfaSecret!.secretEnc,
      );
      if (!valid) throw new UnauthorizedException('Invalid MFA code');
    }

    const tokens = await this.issueTokens(user.id, user.email, opts);
    await this.prisma.dxpUser.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });
    await this.audit.record({
      actorId: user.id,
      action: 'auth.login',
      entityType: 'dxp_user',
      entityId: user.id,
      ipAddress: opts.ipAddress,
      userAgent: opts.userAgent,
    });

    const access = await this.rbac.getUserPermissionKeys(user.id);
    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      expiresIn: this.config.get('JWT_ACCESS_TTL') ?? '15m',
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        mfaEnabled: user.mfaEnabled,
        roles: access.roles,
        permissions: access.permissions,
        isSuperAdmin: access.isSuperAdmin,
      },
    };
  }

  async refresh(
    refreshToken: string,
    opts: { ipAddress?: string; userAgent?: string },
  ) {
    const tokenHash = sha256(refreshToken);
    const existing = await this.prisma.dxpRefreshToken.findFirst({
      where: { tokenHash },
      include: { user: true },
    });

    if (!existing || existing.revokedAt || existing.expiresAt < new Date()) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    // Rotate: revoke old, issue new in same family
    await this.prisma.dxpRefreshToken.update({
      where: { id: existing.id },
      data: { revokedAt: new Date() },
    });

    if (!existing.user.isActive) {
      await this.revokeFamily(existing.familyId);
      throw new UnauthorizedException('Account inactive');
    }

    return this.issueTokens(existing.userId, existing.user.email, {
      ...opts,
      familyId: existing.familyId,
    });
  }

  async logout(refreshToken: string | undefined, userId?: string) {
    if (refreshToken) {
      const tokenHash = sha256(refreshToken);
      const row = await this.prisma.dxpRefreshToken.findFirst({
        where: { tokenHash },
      });
      if (row) {
        await this.revokeFamily(row.familyId);
      }
    }
    if (userId) {
      await this.audit.record({
        actorId: userId,
        action: 'auth.logout',
        entityType: 'dxp_user',
        entityId: userId,
      });
    }
    return { success: true };
  }

  async me(userId: string) {
    const user = await this.prisma.dxpUser.findUnique({
      where: { id: userId },
    });
    if (!user) throw new UnauthorizedException();
    const access = await this.rbac.getUserPermissionKeys(userId);
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      mfaEnabled: user.mfaEnabled,
      roles: access.roles,
      permissions: access.permissions,
      isSuperAdmin: access.isSuperAdmin,
    };
  }

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ) {
    if (newPassword.length < 12) {
      throw new BadRequestException(
        'New password must be at least 12 characters',
      );
    }
    const user = await this.prisma.dxpUser.findUnique({
      where: { id: userId },
    });
    if (!user) throw new UnauthorizedException();
    const ok = await argon2.verify(user.passwordHash, currentPassword);
    if (!ok) throw new UnauthorizedException('Current password is incorrect');

    const passwordHash = await argon2.hash(newPassword, {
      type: argon2.argon2id,
    });
    await this.prisma.dxpUser.update({
      where: { id: userId },
      data: { passwordHash },
    });
    await this.prisma.dxpRefreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    await this.audit.record({
      actorId: userId,
      action: 'auth.password_changed',
      entityType: 'dxp_user',
      entityId: userId,
    });
    return { success: true };
  }

  private async issueTokens(
    userId: string,
    email: string,
    opts: {
      ipAddress?: string;
      userAgent?: string;
      familyId?: string;
    },
  ) {
    const accessToken = await this.jwt.signAsync(
      { sub: userId, email },
      {
        secret: this.config.getOrThrow<string>('JWT_ACCESS_SECRET'),
        expiresIn: (this.config.get<string>('JWT_ACCESS_TTL') ??
          '15m') as `${number}m`,
      },
    );

    const refreshToken = randomToken(48);
    const days = Number(this.config.get('JWT_REFRESH_TTL_DAYS') ?? 14);
    const familyId = opts.familyId ?? cryptoRandomUuid();

    await this.prisma.dxpRefreshToken.create({
      data: {
        userId,
        tokenHash: sha256(refreshToken),
        familyId,
        expiresAt: new Date(Date.now() + days * 24 * 60 * 60 * 1000),
        ipAddress: opts.ipAddress,
        userAgent: opts.userAgent,
      },
    });

    return { accessToken, refreshToken, familyId };
  }

  private async revokeFamily(familyId: string) {
    await this.prisma.dxpRefreshToken.updateMany({
      where: { familyId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}

function cryptoRandomUuid(): string {
  return globalThis.crypto.randomUUID();
}
