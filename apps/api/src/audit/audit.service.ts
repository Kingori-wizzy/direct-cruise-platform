import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  async record(input: {
    actorId?: string | null;
    action: string;
    entityType: string;
    entityId?: string | null;
    metadata?: Prisma.InputJsonValue;
    ipAddress?: string | null;
    userAgent?: string | null;
  }) {
    return this.prisma.dxpAuditLog.create({
      data: {
        actorId: input.actorId ?? null,
        action: input.action,
        entityType: input.entityType,
        entityId: input.entityId ?? null,
        metadata: input.metadata ?? undefined,
        ipAddress: input.ipAddress ?? null,
        userAgent: input.userAgent ?? null,
      },
    });
  }

  async list(params: { page: number; pageSize: number; q?: string }) {
    const where = params.q
      ? {
          OR: [
            { action: { contains: params.q, mode: 'insensitive' as const } },
            {
              entityType: { contains: params.q, mode: 'insensitive' as const },
            },
            { entityId: { contains: params.q, mode: 'insensitive' as const } },
          ],
        }
      : {};

    const [total, data] = await this.prisma.$transaction([
      this.prisma.dxpAuditLog.count({ where }),
      this.prisma.dxpAuditLog.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (params.page - 1) * params.pageSize,
        take: params.pageSize,
        include: {
          actor: { select: { id: true, email: true, fullName: true } },
        },
      }),
    ]);

    return {
      data,
      meta: { page: params.page, pageSize: params.pageSize, total },
    };
  }
}
