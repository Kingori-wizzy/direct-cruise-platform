import { useEffect, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { recordsApi } from '../services/api';
import { resourceFields } from '../nav/navigation';
import './pages.css';

export function ResourceDetailPage() {
  const { resource = '', id = '' } = useParams();
  const fields = resourceFields[resource] || [];
  const [row, setRow] = useState<Record<string, unknown> | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    recordsApi
      .get(resource, id)
      .then((res) => {
        setRow(res.data);
        const next: Record<string, string> = {};
        for (const f of fields) {
          const v = res.data[f.key];
          next[f.key] = v == null ? '' : String(v);
        }
        setForm(next);
      })
      .catch(() => setError('Unable to load record'));
  }, [resource, id]);

  async function onSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload: Record<string, unknown> = {};
      for (const f of fields) {
        const v = form[f.key];
        if (v === '') continue;
        payload[f.key] =
          f.type === 'number' ? Number(v) : f.type === 'date' || f.type === 'datetime-local' ? new Date(v).toISOString() : v;
      }
      const { data } = await recordsApi.update(resource, id, payload);
      setRow(data);
    } catch {
      setError('Save failed');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <p className="breadcrumb">
            <Link to={`/records/${resource}`}>{resource}</Link> / detail
          </p>
          <h1>{String(row?.id || 'Record').slice(0, 8)}…</h1>
        </div>
      </header>
      {error ? <p className="form-error">{error}</p> : null}
      {!row ? <p className="state">Loading…</p> : null}
      {row ? (
        <form className="panel form-grid" onSubmit={onSave}>
          {fields.map((f) => (
            <label key={f.key}>
              {f.label}
              {f.type === 'textarea' ? (
                <textarea
                  value={form[f.key] || ''}
                  onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))}
                />
              ) : (
                <input
                  type={f.type || 'text'}
                  value={form[f.key] || ''}
                  onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))}
                />
              )}
            </label>
          ))}
          <button type="submit" disabled={saving}>
            {saving ? 'Saving…' : 'Save changes'}
          </button>
          <pre className="raw-json">{JSON.stringify(row, null, 2)}</pre>
        </form>
      ) : null}
    </div>
  );
}
