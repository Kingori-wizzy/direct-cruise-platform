import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { RESOURCES, ResourceDef } from './resource.registry';

@Injectable()
export class RecordsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  getDef(key: string): ResourceDef {
    const def = RESOURCES[key];
    if (!def) throw new NotFoundException(`Unknown resource: ${key}`);
    return def;
  }

  private client(def: ResourceDef): any {
    const model = (this.prisma as any)[def.model];
    if (!model) throw new BadRequestException(`Model missing: ${def.model}`);
    return model;
  }

  async list(
    key: string,
    params: { page: number; pageSize: number; q?: string; status?: string },
  ) {
    const def = this.getDef(key);
    const model = this.client(def);
    const where: Record<string, unknown> = {};
    if (def.softDelete) where.archivedAt = null;
    if (params.status) where.status = params.status;
    if (params.q && def.searchFields.length) {
      where.OR = def.searchFields.map((f) => ({
        [f]: { contains: params.q, mode: 'insensitive' },
      }));
    }
    const [total, data] = await this.prisma.$transaction([
      model.count({ where }),
      model.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (params.page - 1) * params.pageSize,
        take: params.pageSize,
      }),
    ]);
    return {
      data,
      meta: { page: params.page, pageSize: params.pageSize, total },
    };
  }

  async get(key: string, id: string) {
    const def = this.getDef(key);
    const row = await this.client(def).findUnique({ where: { id } });
    if (!row || (def.softDelete && row.archivedAt)) {
      throw new NotFoundException('Record not found');
    }
    return row;
  }

  async create(key: string, body: Record<string, unknown>, actorId: string) {
    const def = this.getDef(key);
    const data = { ...(def.createDefaults ?? {}), ...body };
    delete (data as any).id;
    delete (data as any).createdAt;
    delete (data as any).updatedAt;
    delete (data as any).archivedAt;

    if (key === 'quotations' && !data.reference) {
      data.reference = await this.nextRef('QT');
    }
    if (key === 'bookings' && !data.reference) {
      data.reference = await this.nextRef('BK');
    }
    if (key === 'invoices' && !data.number) {
      data.number = await this.nextRef('INV');
    }
    if (key === 'student-profiles' && !data.reference) {
      data.reference = await this.nextRef('STU');
    }
    if (key === 'candidates' && !data.reference) {
      data.reference = await this.nextRef('CAN');
    }
    if (key === 'pages' && data.title && !data.slug) {
      data.slug = slugify(String(data.title));
    }
    if (key === 'destinations' && data.name && !data.slug) {
      data.slug = slugify(String(data.name));
    }
    if (key === 'packages' && data.name && !data.slug) {
      data.slug = slugify(String(data.name));
    }
    if (key === 'articles' && data.title && !data.slug) {
      data.slug = slugify(String(data.title));
    }

    const row = await this.client(def).create({ data });
    await this.audit.record({
      actorId,
      action: `${key}.created`,
      entityType: def.model,
      entityId: row.id,
    });
    return row;
  }

  async update(
    key: string,
    id: string,
    body: Record<string, unknown>,
    actorId: string,
  ) {
    await this.get(key, id);
    const def = this.getDef(key);
    const data = { ...body };
    delete (data as any).id;
    delete (data as any).createdAt;
    delete (data as any).updatedAt;
    const row = await this.client(def).update({ where: { id }, data });
    await this.audit.record({
      actorId,
      action: `${key}.updated`,
      entityType: def.model,
      entityId: id,
      metadata: { fields: Object.keys(data) } as Prisma.InputJsonValue,
    });
    return row;
  }

  async archive(key: string, id: string, actorId: string) {
    const def = this.getDef(key);
    await this.get(key, id);
    if (!def.softDelete) {
      throw new BadRequestException('Archive not supported for this resource');
    }
    const row = await this.client(def).update({
      where: { id },
      data: { archivedAt: new Date() },
    });
    await this.audit.record({
      actorId,
      action: `${key}.archived`,
      entityType: def.model,
      entityId: id,
    });
    return row;
  }

  private async nextRef(prefix: string) {
    const n = Date.now().toString(36).toUpperCase();
    return `${prefix}-${n}`;
  }
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 180);
}
