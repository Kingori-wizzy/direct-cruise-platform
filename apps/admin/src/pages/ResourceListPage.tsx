import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { recordsApi } from '../services/api';
import { resourceFields } from '../nav/navigation';
import './pages.css';

export function ResourceListPage({
  resource: resourceProp,
  title,
}: {
  resource?: string;
  title?: string;
}) {
  const params = useParams();
  const [searchParams] = useSearchParams();
  const resource = resourceProp || params.resource || '';
  const statusFilter = searchParams.get('status') || undefined;
  const fields = resourceFields[resource] || [];
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const columns = useMemo(() => {
    if (!rows.length) return fields.slice(0, 4).map((f) => f.key);
    return Object.keys(rows[0]).filter(
      (k) =>
        !['archivedAt', 'updatedAt', 'passwordHash', 'config', 'snapshot', 'utmJson', 'checklistJson', 'skillsJson', 'highlights', 'inclusions', 'exclusions', 'tags'].includes(
          k,
        ),
    ).slice(0, 6);
  }, [rows, fields]);

  async function load(search = q) {
    setLoading(true);
    setError('');
    try {
      const { data } = await recordsApi.list(resource, {
        page: 1,
        q: search || undefined,
        status: statusFilter,
      });
      setRows(data.data);
      setTotal(data.meta.total);
    } catch {
      setError('Unable to load records (check permissions / API)');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resource, statusFilter]);

  async function onCreate(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload: Record<string, unknown> = {};
      for (const f of fields) {
        const v = form[f.key];
        if (v === undefined || v === '') continue;
        payload[f.key] =
          f.type === 'number' ? Number(v) : f.type === 'datetime-local' || f.type === 'date' ? new Date(v).toISOString() : v;
      }
      await recordsApi.create(resource, payload);
      setShowCreate(false);
      setForm({});
      await load(q);
    } catch {
      setError('Create failed — check required fields and related IDs');
    } finally {
      setSaving(false);
    }
  }

  async function onArchive(id: string) {
    if (!confirm('Archive this record?')) return;
    try {
      await recordsApi.archive(resource, id);
      await load(q);
    } catch {
      setError('Archive failed');
    }
  }

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <p className="breadcrumb">Records / {resource}</p>
          <h1>{title || resource}</h1>
          <p className="page__sub">
            {total} record(s)
            {statusFilter ? ` · status: ${statusFilter}` : ''} · persisted in
            DXP database
          </p>
        </div>
        <div className="toolbar">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void load(q);
            }}
            className="toolbar"
          >
            <input
              placeholder="Search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>
          {fields.length ? (
            <button type="button" onClick={() => setShowCreate((v) => !v)}>
              {showCreate ? 'Close' : 'Create'}
            </button>
          ) : null}
        </div>
      </header>

      {showCreate ? (
        <form className="panel form-grid" onSubmit={onCreate}>
          <h2>Create {resource}</h2>
          {fields.map((f) => (
            <label key={f.key}>
              {f.label}
              {f.required ? ' *' : ''}
              {f.type === 'textarea' ? (
                <textarea
                  value={form[f.key] || ''}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, [f.key]: e.target.value }))
                  }
                  required={f.required}
                />
              ) : (
                <input
                  type={f.type || 'text'}
                  value={form[f.key] || ''}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, [f.key]: e.target.value }))
                  }
                  required={f.required}
                />
              )}
            </label>
          ))}
          <button type="submit" disabled={saving}>
            {saving ? 'Saving…' : 'Save'}
          </button>
        </form>
      ) : null}

      {loading ? <p className="state">Loading…</p> : null}
      {error ? <p className="form-error">{error}</p> : null}
      {!loading && !rows.length ? <p className="state">No records yet. Create one.</p> : null}

      {rows.length ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {columns.map((c) => (
                  <th key={c}>{c}</th>
                ))}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={String(row.id)}>
                  {columns.map((c) => (
                    <td key={c}>
                      {typeof row[c] === 'object'
                        ? JSON.stringify(row[c]).slice(0, 80)
                        : String(row[c] ?? '—')}
                    </td>
                  ))}
                  <td className="actions">
                    <Link to={`/records/${resource}/${row.id}`}>Open</Link>
                    <button type="button" className="linkish" onClick={() => void onArchive(String(row.id))}>
                      Archive
                    </button>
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
