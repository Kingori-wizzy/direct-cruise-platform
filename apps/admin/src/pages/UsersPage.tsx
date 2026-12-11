import { useEffect, useState, type FormEvent } from 'react';
import { rbacApi, usersApi } from '../services/api';
import './pages.css';

type UserRow = {
  id: string;
  email: string;
  fullName: string;
  isActive: boolean;
  roles: Array<{ key: string; name: string }>;
  lastLoginAt?: string | null;
};

export function UsersPage() {
  const [rows, setRows] = useState<UserRow[]>([]);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [roleKeys, setRoleKeys] = useState<string[]>([]);
  const [availableRoles, setAvailableRoles] = useState<Array<{ key: string; name: string }>>([]);
  const [form, setForm] = useState({
    email: '',
    fullName: '',
    password: '',
  });
  const [saving, setSaving] = useState(false);

  async function load(search = q) {
    setLoading(true);
    setError('');
    try {
      const { data } = await usersApi.list({ page: 1, q: search || undefined });
      setRows(data.data);
      setTotal(data.meta.total);
    } catch {
      setError('Unable to load users');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load('');
    rbacApi.roles().then((res) => {
      setAvailableRoles(
        res.data.map((r: { key: string; name: string }) => ({
          key: r.key,
          name: r.name,
        })),
      );
    });
  }, []);

  async function onCreate(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await usersApi.create({
        ...form,
        roleKeys: roleKeys.length ? roleKeys : undefined,
      });
      setShowCreate(false);
      setForm({ email: '', fullName: '', password: '' });
      setRoleKeys([]);
      await load(q);
    } catch {
      setError('Create user failed (password min 12 chars, unique email)');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <p className="breadcrumb">Administration / Users</p>
          <h1>Users</h1>
          <p className="page__sub">{total} staff account(s)</p>
        </div>
        <div className="toolbar">
          <form
            className="toolbar"
            onSubmit={(e) => {
              e.preventDefault();
              void load(q);
            }}
          >
            <input
              placeholder="Search name or email"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>
          <button type="button" onClick={() => setShowCreate((v) => !v)}>
            {showCreate ? 'Close' : 'Create user'}
          </button>
        </div>
      </header>

      {showCreate ? (
        <form className="panel form-grid" onSubmit={onCreate}>
          <h2>Create staff user</h2>
          <label>
            Full name
            <input
              required
              value={form.fullName}
              onChange={(e) => setForm((s) => ({ ...s, fullName: e.target.value }))}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
            />
          </label>
          <label>
            Temporary password (min 12)
            <input
              type="password"
              required
              minLength={12}
              value={form.password}
              onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))}
            />
          </label>
          <fieldset>
            <legend>Roles</legend>
            {availableRoles.map((r) => (
              <label key={r.key} className="check">
                <input
                  type="checkbox"
                  checked={roleKeys.includes(r.key)}
                  onChange={(e) =>
                    setRoleKeys((keys) =>
                      e.target.checked
                        ? [...keys, r.key]
                        : keys.filter((k) => k !== r.key),
                    )
                  }
                />
                {r.name}
              </label>
            ))}
          </fieldset>
          <button type="submit" disabled={saving}>
            {saving ? 'Saving…' : 'Create user'}
          </button>
        </form>
      ) : null}

      {loading ? <p className="state">Loading…</p> : null}
      {error ? <p className="form-error">{error}</p> : null}

      {rows.length ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Roles</th>
                <th>Status</th>
                <th>Last login</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((u) => (
                <tr key={u.id}>
                  <td>{u.fullName}</td>
                  <td>{u.email}</td>
                  <td>{u.roles.map((r) => r.name).join(', ') || '—'}</td>
                  <td>
                    <span
                      className={`badge ${u.isActive ? 'badge--actual' : 'badge--unavailable'}`}
                    >
                      {u.isActive ? 'active' : 'inactive'}
                    </span>
                  </td>
                  <td>
                    {u.lastLoginAt
                      ? new Date(u.lastLoginAt).toLocaleString()
                      : '—'}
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
