import { useState, type FormEvent } from 'react';
import { recordsApi } from '../services/api';
import './pages.css';

export function Customer360Page() {
  const [q, setQ] = useState('');
  const [contact, setContact] = useState<Record<string, unknown> | null>(null);
  const [related, setRelated] = useState<Record<string, unknown[]>>({});
  const [error, setError] = useState('');

  async function search(e: FormEvent) {
    e.preventDefault();
    setError('');
    setContact(null);
    try {
      const { data } = await recordsApi.list('contacts', { q, pageSize: 5 });
      const row = data.data[0];
      if (!row) {
        setError('No contact found');
        return;
      }
      setContact(row);
      const id = String(row.id);
      const [leads, quotes, bookings, tickets, activities, tasks] = await Promise.all([
        recordsApi.list('leads', { q: String(row.email || row.lastName || ''), pageSize: 20 }),
        recordsApi.list('quotations', { pageSize: 50 }),
        recordsApi.list('bookings', { pageSize: 50 }),
        recordsApi.list('tickets', { pageSize: 50 }),
        recordsApi.list('activities', { pageSize: 50 }),
        recordsApi.list('tasks', { pageSize: 50 }),
      ]);
      setRelated({
        leads: leads.data.data.filter((x: any) => x.contactId === id || x.email === row.email),
        quotations: quotes.data.data.filter((x: any) => x.contactId === id),
        bookings: bookings.data.data.filter((x: any) => x.contactId === id),
        tickets: tickets.data.data.filter((x: any) => x.contactId === id),
        activities: activities.data.data.filter((x: any) => x.contactId === id),
        tasks: tasks.data.data.filter((x: any) => x.contactId === id),
      });
    } catch {
      setError('Search failed');
    }
  }

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <p className="breadcrumb">CRM / Customer 360</p>
          <h1>Customer 360</h1>
          <p className="page__sub">
            Consolidated profile — search by name or email. Related records linked by contactId.
          </p>
        </div>
        <form className="toolbar" onSubmit={search}>
          <input
            placeholder="Search contacts"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            required
          />
          <button type="submit">Open profile</button>
        </form>
      </header>
      {error ? <p className="form-error">{error}</p> : null}
      {contact ? (
        <>
          <article className="panel">
            <h2>
              {String(contact.firstName)} {String(contact.lastName)}
            </h2>
            <p>
              {String(contact.email || '—')} · {String(contact.phone || '—')} ·{' '}
              {String(contact.status)}
            </p>
            <pre className="raw-json">{JSON.stringify(contact, null, 2)}</pre>
          </article>
          {Object.entries(related).map(([key, rows]) => (
            <article key={key} className="panel">
              <h2>
                {key} ({rows.length})
              </h2>
              {!rows.length ? <p className="state">None linked</p> : null}
              <ul>
                {rows.map((r: any) => (
                  <li key={r.id}>
                    {r.reference || r.subject || r.title || r.fullName || r.id}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </>
      ) : null}
    </div>
  );
}
