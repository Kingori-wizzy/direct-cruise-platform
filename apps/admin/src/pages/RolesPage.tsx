import { useEffect, useState } from 'react';
import { rbacApi } from '../services/api';
import './pages.css';

type Role = {
  id: string;
  key: string;
  name: string;
  description?: string | null;
  permissions: Array<{ permission: { key: string } }>;
  _count: { users: number };
};

export function RolesPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    rbacApi
      .roles()
      .then((res) => setRoles(res.data))
      .catch(() => setError('Unable to load roles'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <p className="breadcrumb">Administration / Roles</p>
          <h1>Roles & permissions</h1>
          <p className="page__sub">
            Backend-enforced RBAC. Navigation hides modules you cannot access.
          </p>
        </div>
      </header>

      {loading ? <p className="state">Loading…</p> : null}
      {error ? <p className="form-error">{error}</p> : null}

      <div className="stack">
        {roles.map((role) => (
          <article key={role.id} className="panel">
            <h2>{role.name}</h2>
            <p className="page__sub">
              <code>{role.key}</code> · {role._count.users} user(s)
            </p>
            <p>{role.description}</p>
            <div className="chip-row">
              {role.permissions.map((p) => (
                <span key={p.permission.key} className="chip">
                  {p.permission.key}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
