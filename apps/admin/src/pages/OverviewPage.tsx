import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { overviewApi } from '../services/api';
import './pages.css';

type Metric = {
  key: string;
  label: string;
  value: number | null;
  nature: string;
  note?: string;
};

const GROUPS: Array<{ title: string; keys: string[] }> = [
  {
    title: 'Pipeline',
    keys: ['contacts', 'leads', 'quotations', 'accepted_quotations', 'bookings'],
  },
  {
    title: 'Operations',
    keys: ['open_tasks', 'overdue_tasks', 'open_tickets', 'job_orders', 'candidates'],
  },
  {
    title: 'Finance & content',
    keys: ['open_invoices', 'recorded_revenue', 'published_pages'],
  },
  {
    title: 'Platform',
    keys: ['active_staff_users', 'roles', 'audit_events'],
  },
];

/** Every dashboard metric opens its related admin screen */
const METRIC_LINKS: Record<string, { to: string; hint: string }> = {
  contacts: { to: '/crm/contacts', hint: 'Open contacts' },
  leads: { to: '/crm/leads', hint: 'Open leads' },
  quotations: { to: '/sales/quotations', hint: 'Open quotations' },
  accepted_quotations: {
    to: '/sales/quotations?status=accepted',
    hint: 'Open accepted quotations',
  },
  bookings: { to: '/sales/bookings', hint: 'Open bookings' },
  open_tasks: { to: '/tasks', hint: 'Open tasks' },
  overdue_tasks: { to: '/tasks?status=open', hint: 'Open overdue tasks' },
  open_tickets: { to: '/support/tickets', hint: 'Open tickets' },
  job_orders: { to: '/workforce/job-orders', hint: 'Open job orders' },
  candidates: { to: '/workforce/candidates', hint: 'Open candidates' },
  open_invoices: { to: '/finance/invoices', hint: 'Open invoices' },
  recorded_revenue: { to: '/finance/payments', hint: 'Open payments' },
  published_pages: { to: '/cms/pages?status=published', hint: 'Open CMS pages' },
  active_staff_users: { to: '/users', hint: 'Open users' },
  roles: { to: '/roles', hint: 'Open roles' },
  audit_events: { to: '/audit', hint: 'Open audit logs' },
};

export function OverviewPage() {
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [alerts, setAlerts] = useState<Array<{ message: string }>>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    overviewApi
      .dashboard()
      .then((res) => {
        setMetrics(res.data.metrics);
        setAlerts(res.data.alerts || []);
      })
      .catch(() => setError('Unable to load dashboard metrics'))
      .finally(() => setLoading(false));
  }, []);

  const byKey = useMemo(
    () => Object.fromEntries(metrics.map((m) => [m.key, m])),
    [metrics],
  );

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <h1>Executive Dashboard</h1>
          <p className="page__sub">
            Live counts from the local DXP database. Click any metric to open
            that module — values are labelled by data nature, nothing is
            fabricated.
          </p>
        </div>
      </header>

      {loading ? <p className="state">Loading dashboard…</p> : null}
      {error ? <p className="form-error">{error}</p> : null}
      {alerts.map((a, i) => (
        <Link
          key={i}
          to="/tasks"
          className="alert-banner alert-banner--link"
          role="status"
        >
          <strong>Alert</strong>
          <span>{a.message}</span>
          <span className="alert-banner__cta">View tasks →</span>
        </Link>
      ))}

      {GROUPS.map((group) => {
        const items = group.keys
          .map((k) => byKey[k])
          .filter(Boolean) as Metric[];
        if (!items.length) return null;
        return (
          <section key={group.title} className="metric-section">
            <h2 className="metric-section__title">{group.title}</h2>
            <div className="metric-grid">
              {items.map((m) => {
                const link = METRIC_LINKS[m.key];
                const body = (
                  <>
                    <p className="metric-card__label">{m.label}</p>
                    <p className="metric-card__value">
                      {m.value === null ? '—' : m.value}
                    </p>
                    <div className="metric-card__foot">
                      <span className={`badge badge--${m.nature}`}>
                        {m.nature}
                      </span>
                      {link ? (
                        <span className="metric-card__cta">Open →</span>
                      ) : null}
                    </div>
                    {m.note ? (
                      <p className="metric-card__note">{m.note}</p>
                    ) : null}
                  </>
                );

                if (!link) {
                  return (
                    <article key={m.key} className="metric-card">
                      {body}
                    </article>
                  );
                }

                return (
                  <Link
                    key={m.key}
                    to={link.to}
                    className="metric-card metric-card--link"
                    title={link.hint}
                    aria-label={`${m.label}: ${m.value ?? 'n/a'}. ${link.hint}`}
                  >
                    {body}
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
