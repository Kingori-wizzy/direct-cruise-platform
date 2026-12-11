import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RbacService {
  constructor(private readonly prisma: PrismaService) {}

  async listRoles() {
    return this.prisma.dxpRole.findMany({
      orderBy: { name: 'asc' },
      include: {
        permissions: { include: { permission: true } },
        _count: { select: { users: true } },
      },
    });
  }

  async listPermissions() {
    return this.prisma.dxpPermission.findMany({ orderBy: { key: 'asc' } });
  }

  async getUserPermissionKeys(userId: string): Promise<{
    roles: string[];
    permissions: string[];
    isSuperAdmin: boolean;
  }> {
    const links = await this.prisma.dxpUserRole.findMany({
      where: { userId },
      include: {
        role: {
          include: {
            permissions: { include: { permission: true } },
          },
        },
      },
    });

    const roles = links.map((l) => l.role.key);
    const permissions = [
      ...new Set(
        links.flatMap((l) =>
          l.role.permissions.map((rp) => rp.permission.key),
        ),
      ),
    ];
    const isSuperAdmin =
      roles.includes('super_admin') ||
      permissions.includes('system.superadmin');

    return { roles, permissions, isSuperAdmin };
  }
}
