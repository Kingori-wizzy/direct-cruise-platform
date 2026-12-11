import { useEffect, useState } from 'react';
import { auditApi } from '../services/api';
import './pages.css';

type AuditRow = {
  id: string;
  action: string;
  entityType: string;
  entityId?: string | null;
  createdAt: string;
  actor?: { email: string; fullName: string } | null;
};

export function AuditPage() {
  const [rows, setRows] = useState<AuditRow[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    auditApi
      .list({ page: 1 })
      .then((res) => {
        setRows(res.data.data);
        setTotal(res.data.meta.total);
      })
      .catch(() => setError('Unable to load audit log'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <p className="breadcrumb">Administration / Audit Logs</p>
          <h1>Audit logs</h1>
          <p className="page__sub">
            Append-only history · {total} event(s). No delete API.
          </p>
        </div>
      </header>

      {loading ? <p className="state">Loading…</p> : null}
      {error ? <p className="form-error">{error}</p> : null}

      {rows.length ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>When</th>
                <th>Actor</th>
                <th>Action</th>
                <th>Entity</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{new Date(r.createdAt).toLocaleString()}</td>
                  <td>{r.actor?.email ?? 'system'}</td>
                  <td>{r.action}</td>
                  <td>
                    {r.entityType}
                    {r.entityId ? ` / ${r.entityId.slice(0, 8)}…` : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
