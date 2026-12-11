import {
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/permissions.decorator';
import { RecordsService } from './records.service';
import { RESOURCES } from './resource.registry';

@Controller('records')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class RecordsController {
  constructor(private readonly records: RecordsService) {}

  @Get('_meta/resources')
  @RequirePermissions('overview.view')
  listResources() {
    return Object.values(RESOURCES).map((r) => ({
      key: r.key,
      permission: r.permission,
      searchFields: r.searchFields,
      softDelete: !!r.softDelete,
    }));
  }

  @Get(':resource')
  @RequirePermissions('overview.view')
  async list(
    @Param('resource') resource: string,
    @Query('page') page = '1',
    @Query('pageSize') pageSize = '20',
    @Query('q') q?: string,
    @Query('status') status?: string,
    @Req() req?: Request,
  ) {
    this.assertPerm(req!, resource, 'view');
    return this.records.list(resource, {
      page: Math.max(1, Number(page) || 1),
      pageSize: Math.min(100, Math.max(1, Number(pageSize) || 20)),
      q,
      status,
    });
  }

  @Get(':resource/:id')
  @RequirePermissions('overview.view')
  get(
    @Param('resource') resource: string,
    @Param('id') id: string,
    @Req() req: Request,
  ) {
    this.assertPerm(req, resource, 'view');
    return this.records.get(resource, id);
  }

  @Post(':resource')
  @RequirePermissions('overview.view')
  create(
    @Param('resource') resource: string,
    @Body() body: Record<string, unknown>,
    @Req() req: Request,
  ) {
    this.assertPerm(req, resource, 'edit');
    const actor = req.user as { id: string };
    return this.records.create(resource, body, actor.id);
  }

  @Patch(':resource/:id')
  @RequirePermissions('overview.view')
  update(
    @Param('resource') resource: string,
    @Param('id') id: string,
    @Body() body: Record<string, unknown>,
    @Req() req: Request,
  ) {
    this.assertPerm(req, resource, 'edit');
    const actor = req.user as { id: string };
    return this.records.update(resource, id, body, actor.id);
  }

  @Delete(':resource/:id')
  @RequirePermissions('overview.view')
  archive(
    @Param('resource') resource: string,
    @Param('id') id: string,
    @Req() req: Request,
  ) {
    this.assertPerm(req, resource, 'edit');
    const actor = req.user as { id: string };
    return this.records.archive(resource, id, actor.id);
  }

  private assertPerm(
    req: Request,
    resource: string,
    action: 'view' | 'edit',
  ) {
    const def = this.records.getDef(resource);
    const user = req.user as {
      isSuperAdmin?: boolean;
      permissions?: string[];
    };
    if (user?.isSuperAdmin || user?.permissions?.includes('system.superadmin')) {
      return;
    }
    const base = def.permission.replace('.view', '');
    const needed =
      action === 'view'
        ? def.permission
        : `${base}.edit`;
    const alt = action === 'edit' ? `${base}.create` : def.permission;
    const ok =
      user?.permissions?.includes(needed) ||
      user?.permissions?.includes(alt) ||
      user?.permissions?.includes(def.permission);
    if (!ok) {
      throw new ForbiddenException(`Missing permission ${needed}`);
    }
  }
}
