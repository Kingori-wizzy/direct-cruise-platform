import { Controller, Get, UseGuards } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/permissions.decorator';

@Controller('overview')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class OverviewController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('dashboard')
  @RequirePermissions('overview.view')
  async dashboard() {
    const [
      users,
      roles,
      auditEvents,
      leads,
      contacts,
      quotations,
      acceptedQuotes,
      bookings,
      openTickets,
      jobOrders,
      candidates,
      invoicesOpen,
      tasksOpen,
      pagesPublished,
      overdueTasks,
    ] = await Promise.all([
      this.prisma.dxpUser.count({ where: { isActive: true } }),
      this.prisma.dxpRole.count(),
      this.prisma.dxpAuditLog.count(),
      this.prisma.crmLead.count({ where: { archivedAt: null } }),
      this.prisma.crmContact.count({ where: { archivedAt: null } }),
      this.prisma.salesQuotation.count({ where: { archivedAt: null } }),
      this.prisma.salesQuotation.count({
        where: { status: 'accepted', archivedAt: null },
      }),
      this.prisma.salesBooking.count({ where: { archivedAt: null } }),
      this.prisma.supportTicket.count({
        where: {
          archivedAt: null,
          status: { in: ['new', 'open', 'in_progress'] },
        },
      }),
      this.prisma.wfJobOrder.count({ where: { archivedAt: null } }),
      this.prisma.wfCandidate.count({ where: { archivedAt: null } }),
      this.prisma.finInvoice.count({
        where: { status: { in: ['issued', 'partial', 'overdue'] }, archivedAt: null },
      }),
      this.prisma.crmTask.count({
        where: { status: 'open', archivedAt: null },
      }),
      this.prisma.cmsPage.count({
        where: { status: 'published', archivedAt: null },
      }),
      this.prisma.crmTask.count({
        where: {
          status: 'open',
          archivedAt: null,
          dueAt: { lt: new Date() },
        },
      }),
    ]);

    const payments = await this.prisma.finPayment.aggregate({
      _sum: { amount: true },
    });

    return {
      metrics: [
        metric('active_staff_users', 'Active staff users', users),
        metric('roles', 'Roles configured', roles),
        metric('audit_events', 'Audit events', auditEvents),
        metric('contacts', 'Contacts', contacts),
        metric('leads', 'Total leads / enquiries', leads),
        metric('quotations', 'Quotations issued', quotations),
        metric('accepted_quotations', 'Accepted quotations', acceptedQuotes),
        metric('bookings', 'Active bookings (all statuses)', bookings),
        metric('open_tickets', 'Open support tickets', openTickets),
        metric('job_orders', 'Job orders', jobOrders),
        metric('candidates', 'Candidates', candidates),
        metric('open_invoices', 'Open customer invoices', invoicesOpen),
        metric('open_tasks', 'Open tasks', tasksOpen),
        metric('overdue_tasks', 'Overdue follow-ups', overdueTasks),
        metric('published_pages', 'Published CMS pages', pagesPublished),
        {
          key: 'recorded_revenue',
          label: 'Recorded payments (sum)',
          value: payments._sum.amount ? Number(payments._sum.amount) : 0,
          nature: 'actual',
          note: 'Sum of FinPayment rows only — not quoted pipeline',
        },
      ],
      alerts: overdueTasks
        ? [
            {
              type: 'overdue_tasks',
              message: `${overdueTasks} overdue task(s) need attention`,
            },
          ]
        : [],
    };
  }
}

function metric(key: string, label: string, value: number) {
  return { key, label, value, nature: 'actual' as const };
}
