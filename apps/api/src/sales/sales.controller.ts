import {
  Body,
  Controller,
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

@Controller('sales')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class SalesController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  @Post('quotations/:id/items')
  @RequirePermissions('sales.edit')
  async setItems(
    @Param('id') id: string,
    @Body()
    body: {
      items: Array<{
        description: string;
        quantity: number;
        unitAmount: number;
        supplierCostAmount?: number;
      }>;
    },
    @Req() req: Request,
  ) {
    const quote = await this.prisma.salesQuotation.findUnique({
      where: { id },
    });
    if (!quote) throw new NotFoundException();

    await this.prisma.salesQuotationItem.deleteMany({
      where: { quotationId: id },
    });

    let subtotal = new Prisma.Decimal(0);
    const rows = (body.items ?? []).map((item, i) => {
      const qty = new Prisma.Decimal(item.quantity || 0);
      const unit = new Prisma.Decimal(item.unitAmount || 0);
      const line = qty.mul(unit);
      subtotal = subtotal.add(line);
      return {
        quotationId: id,
        description: item.description,
        quantity: qty,
        unitAmount: unit,
        lineTotal: line,
        supplierCostAmount:
          item.supplierCostAmount != null
            ? new Prisma.Decimal(item.supplierCostAmount)
            : null,
        sortOrder: i,
      };
    });
    if (rows.length) await this.prisma.salesQuotationItem.createMany({ data: rows });

    const updated = await this.prisma.salesQuotation.update({
      where: { id },
      data: { subtotal, total: subtotal },
      include: { items: { orderBy: { sortOrder: 'asc' } } },
    });
    const actor = req.user as { id: string };
    await this.audit.record({
      actorId: actor.id,
      action: 'sales.quotation.items_saved',
      entityType: 'salesQuotation',
      entityId: id,
    });
    return updated;
  }

  @Post('quotations/:id/accept')
  @RequirePermissions('sales.edit')
  async accept(@Param('id') id: string, @Req() req: Request) {
    const updated = await this.prisma.salesQuotation.update({
      where: { id },
      data: { status: 'accepted', acceptedAt: new Date() },
    });
    const actor = req.user as { id: string };
    await this.audit.record({
      actorId: actor.id,
      action: 'sales.quotation.accepted',
      entityType: 'salesQuotation',
      entityId: id,
    });
    return updated;
  }

  @Post('quotations/:id/convert-booking')
  @RequirePermissions('sales.edit')
  async convertBooking(@Param('id') id: string, @Req() req: Request) {
    const quote = await this.prisma.salesQuotation.findUnique({
      where: { id },
    });
    if (!quote) throw new NotFoundException();
    if (quote.status !== 'accepted') {
      return {
        success: false,
        message: 'Quotation must be accepted before booking conversion',
      };
    }
    const ref = `BK-${Date.now().toString(36).toUpperCase()}`;
    const booking = await this.prisma.salesBooking.create({
      data: {
        reference: ref,
        contactId: quote.contactId,
        quotationId: quote.id,
        serviceLine: quote.serviceLine,
        status: 'pending_confirmation',
        paymentStatus: 'unpaid',
        ownerId: quote.ownerId,
      },
    });
    await this.prisma.salesQuotation.update({
      where: { id },
      data: { status: 'converted' },
    });
    const actor = req.user as { id: string };
    await this.audit.record({
      actorId: actor.id,
      action: 'sales.booking.created_from_quote',
      entityType: 'salesBooking',
      entityId: booking.id,
      metadata: { quotationId: id },
    });
    return booking;
  }
}
