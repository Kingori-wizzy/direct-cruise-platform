import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as argon2 from 'argon2';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async list(params: { page: number; pageSize: number; q?: string }) {
    const where = params.q
      ? {
          OR: [
            { email: { contains: params.q, mode: 'insensitive' as const } },
            { fullName: { contains: params.q, mode: 'insensitive' as const } },
          ],
        }
      : {};

    const [total, data] = await this.prisma.$transaction([
      this.prisma.dxpUser.count({ where }),
      this.prisma.dxpUser.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (params.page - 1) * params.pageSize,
        take: params.pageSize,
        select: {
          id: true,
          email: true,
          fullName: true,
          isActive: true,
          mfaEnabled: true,
          lastLoginAt: true,
          createdAt: true,
          roles: { include: { role: true } },
        },
      }),
    ]);

    return {
      data: data.map((u) => ({
        ...u,
        roles: u.roles.map((r) => ({ key: r.role.key, name: r.role.name })),
      })),
      meta: { page: params.page, pageSize: params.pageSize, total },
    };
  }

  async create(
    input: {
      email: string;
      fullName: string;
      password: string;
      roleKeys?: string[];
      isActive?: boolean;
    },
    actorId: string,
  ) {
    if (input.password.length < 12) {
      throw new BadRequestException('Password must be at least 12 characters');
    }
    const passwordHash = await argon2.hash(input.password, {
      type: argon2.argon2id,
    });
    const roles = input.roleKeys?.length
      ? await this.prisma.dxpRole.findMany({
          where: { key: { in: input.roleKeys } },
        })
      : [];

    const user = await this.prisma.dxpUser.create({
      data: {
        email: input.email.toLowerCase().trim(),
        fullName: input.fullName.trim(),
        passwordHash,
        isActive: input.isActive ?? true,
        roles: {
          create: roles.map((r) => ({ roleId: r.id })),
        },
      },
      select: {
        id: true,
        email: true,
        fullName: true,
        isActive: true,
        createdAt: true,
      },
    });

    await this.audit.record({
      actorId,
      action: 'user.created',
      entityType: 'dxp_user',
      entityId: user.id,
      metadata: { email: user.email, roleKeys: input.roleKeys ?? [] },
    });

    return user;
  }

  async update(
    id: string,
    input: {
      fullName?: string;
      isActive?: boolean;
      roleKeys?: string[];
    },
    actorId: string,
  ) {
    const existing = await this.prisma.dxpUser.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('User not found');

    if (input.roleKeys) {
      const roles = await this.prisma.dxpRole.findMany({
        where: { key: { in: input.roleKeys } },
      });
      await this.prisma.$transaction([
        this.prisma.dxpUserRole.deleteMany({ where: { userId: id } }),
        this.prisma.dxpUserRole.createMany({
          data: roles.map((r) => ({ userId: id, roleId: r.id })),
        }),
        this.prisma.dxpUser.update({
          where: { id },
          data: {
            fullName: input.fullName?.trim(),
            isActive: input.isActive,
          },
        }),
      ]);
    } else {
      await this.prisma.dxpUser.update({
        where: { id },
        data: {
          fullName: input.fullName?.trim(),
          isActive: input.isActive,
        },
      });
    }

    await this.audit.record({
      actorId,
      action: 'user.updated',
      entityType: 'dxp_user',
      entityId: id,
      metadata: input as object,
    });

    return this.prisma.dxpUser.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        fullName: true,
        isActive: true,
        mfaEnabled: true,
        roles: { include: { role: true } },
      },
    });
  }
}
