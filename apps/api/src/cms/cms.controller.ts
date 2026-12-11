import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import type { Request } from 'express';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/permissions.decorator';

@Controller('cms')
export class CmsController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  /** Public published content only */
  @Get('published/pages/:slug')
  async publishedPage(@Param('slug') slug: string) {
    const page = await this.prisma.cmsPage.findFirst({
      where: { slug, status: 'published', archivedAt: null },
      include: {
        sections: { where: { visible: true }, orderBy: { sortOrder: 'asc' } },
      },
    });
    if (!page) throw new NotFoundException('Published page not found');
    return page;
  }

  @Post('pages/:id/publish')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions('cms.publish')
  async publish(@Param('id') id: string, @Req() req: Request) {
    const page = await this.prisma.cmsPage.findUnique({
      where: { id },
      include: { sections: true },
    });
    if (!page) throw new NotFoundException();
    const versionNo =
      (await this.prisma.cmsPageVersion.count({ where: { pageId: id } })) + 1;
    await this.prisma.cmsPageVersion.create({
      data: {
        pageId: id,
        versionNo,
        snapshot: {
          title: page.title,
          slug: page.slug,
          sections: page.sections,
          seoTitle: page.seoTitle,
          seoDescription: page.seoDescription,
        } as Prisma.InputJsonValue,
        note: 'publish snapshot',
      },
    });
    const updated = await this.prisma.cmsPage.update({
      where: { id },
      data: { status: 'published', publishedAt: new Date() },
    });
    const actor = req.user as { id: string };
    await this.audit.record({
      actorId: actor.id,
      action: 'cms.page.published',
      entityType: 'cmsPage',
      entityId: id,
    });
    return updated;
  }

  @Post('pages/:id/unpublish')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions('cms.publish')
  async unpublish(@Param('id') id: string, @Req() req: Request) {
    const updated = await this.prisma.cmsPage.update({
      where: { id },
      data: { status: 'draft', publishedAt: null },
    });
    const actor = req.user as { id: string };
    await this.audit.record({
      actorId: actor.id,
      action: 'cms.page.unpublished',
      entityType: 'cmsPage',
      entityId: id,
    });
    return updated;
  }

  @Post('pages/:id/sections')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions('cms.edit')
  async saveSections(
    @Param('id') id: string,
    @Body()
    body: {
      sections: Array<{
        id?: string;
        type: string;
        sortOrder: number;
        visible?: boolean;
        config: Record<string, unknown>;
      }>;
    },
    @Req() req: Request,
  ) {
    const page = await this.prisma.cmsPage.findUnique({ where: { id } });
    if (!page) throw new NotFoundException();
    await this.prisma.cmsPageSection.deleteMany({ where: { pageId: id } });
    await this.prisma.cmsPageSection.createMany({
      data: (body.sections ?? []).map((s, i) => ({
        pageId: id,
        type: s.type,
        sortOrder: s.sortOrder ?? i,
        visible: s.visible ?? true,
        config: (s.config ?? {}) as Prisma.InputJsonValue,
      })),
    });
    const actor = req.user as { id: string };
    await this.audit.record({
      actorId: actor.id,
      action: 'cms.page.sections_saved',
      entityType: 'cmsPage',
      entityId: id,
    });
    return this.prisma.cmsPage.findUnique({
      where: { id },
      include: { sections: { orderBy: { sortOrder: 'asc' } } },
    });
  }

  @Get('pages/:id/preview')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @RequirePermissions('cms.view')
  async preview(@Param('id') id: string) {
    const page = await this.prisma.cmsPage.findUnique({
      where: { id },
      include: { sections: { orderBy: { sortOrder: 'asc' } } },
    });
    if (!page) throw new NotFoundException();
    return { ...page, preview: true };
  }
}
