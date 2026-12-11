import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { recordsApi } from '../services/api';
import './pages.css';

export function ModuleDashboard({
  title,
  description,
  links,
}: {
  title: string;
  description: string;
  links: Array<{ to: string; label: string; resource?: string }>;
}) {
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    void (async () => {
      const next: Record<string, number> = {};
      for (const link of links) {
        if (!link.resource) continue;
        try {
          const { data } = await recordsApi.list(link.resource, { page: 1, pageSize: 1 });
          next[link.resource] = data.meta.total;
        } catch {
          next[link.resource] = 0;
        }
      }
      setCounts(next);
    })();
  }, [links]);

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <p className="breadcrumb">Module</p>
          <h1>{title}</h1>
          <p className="page__sub">{description}</p>
        </div>
      </header>
      <div className="metric-grid">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="metric-card metric-card--link">
            <p className="metric-card__label">{l.label}</p>
            <p className="metric-card__value">
              {l.resource ? (counts[l.resource] ?? '…') : '→'}
            </p>
            <div className="metric-card__foot">
              <span className="badge badge--actual">open</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
