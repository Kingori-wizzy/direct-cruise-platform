import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { recordsApi, salesApi } from '../services/api';
import './pages.css';

type Item = { description: string; quantity: number; unitAmount: number };

export function QuotationBuilderPage() {
  const [quotes, setQuotes] = useState<Array<{ id: string; reference: string; status: string; total: string }>>([]);
  const [quoteId, setQuoteId] = useState('');
  const [items, setItems] = useState<Item[]>([
    { description: 'Service package', quantity: 1, unitAmount: 0 },
  ]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [serviceLine, setServiceLine] = useState('safari');
  const [creating, setCreating] = useState(false);

  async function refresh() {
    const { data } = await recordsApi.list('quotations', { pageSize: 50 });
    setQuotes(data.data);
    if (!quoteId && data.data[0]) setQuoteId(data.data[0].id);
  }

  useEffect(() => {
    void refresh();
  }, []);

  const total = items.reduce((s, i) => s + i.quantity * i.unitAmount, 0);

  async function createQuote(e: FormEvent) {
    e.preventDefault();
    setCreating(true);
    setError('');
    try {
      const { data } = await recordsApi.create('quotations', {
        serviceLine,
        status: 'draft',
        currency: 'USD',
      });
      setQuoteId(data.id);
      await refresh();
      setMessage(`Created ${data.reference}`);
    } catch {
      setError('Could not create quotation');
    } finally {
      setCreating(false);
    }
  }

  async function saveItems() {
    setError('');
    try {
      const { data } = await salesApi.setItems(quoteId, items);
      setMessage(`Saved items. Server total: ${data.total}`);
      await refresh();
    } catch {
      setError('Save items failed');
    }
  }

  async function accept() {
    try {
      await salesApi.accept(quoteId);
      setMessage('Quotation accepted');
      await refresh();
    } catch {
      setError('Accept failed');
    }
  }

  async function convert() {
    try {
      const { data } = await salesApi.convertBooking(quoteId);
      if (data.success === false) {
        setError(data.message);
        return;
      }
      setMessage(`Booking created: ${data.reference}`);
    } catch {
      setError('Convert failed — quotation must be accepted first');
    }
  }

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <p className="breadcrumb">Sales / Quotation Builder</p>
          <h1>Quotation Builder</h1>
          <p className="page__sub">
            Server-validated totals · no invented tax/commission · accept before booking
          </p>
        </div>
      </header>

      <form className="panel toolbar" onSubmit={createQuote}>
        <label>
          Service line
          <select value={serviceLine} onChange={(e) => setServiceLine(e.target.value)}>
            {['safari', 'cruise', 'flight', 'hotel', 'transfer', 'student', 'corporate', 'workforce'].map(
              (s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ),
            )}
          </select>
        </label>
        <button type="submit" disabled={creating}>
          New quotation
        </button>
        <select value={quoteId} onChange={(e) => setQuoteId(e.target.value)}>
          {quotes.map((q) => (
            <option key={q.id} value={q.id}>
              {q.reference} · {q.status} · {q.total}
            </option>
          ))}
        </select>
      </form>

      <div className="panel">
        <h2>Line items</h2>
        {items.map((item, i) => (
          <div key={i} className="toolbar">
            <input
              placeholder="Description"
              value={item.description}
              onChange={(e) =>
                setItems((list) =>
                  list.map((row, idx) =>
                    idx === i ? { ...row, description: e.target.value } : row,
                  ),
                )
              }
            />
            <input
              type="number"
              step="0.01"
              value={item.quantity}
              onChange={(e) =>
                setItems((list) =>
                  list.map((row, idx) =>
                    idx === i ? { ...row, quantity: Number(e.target.value) } : row,
                  ),
                )
              }
            />
            <input
              type="number"
              step="0.01"
              value={item.unitAmount}
              onChange={(e) =>
                setItems((list) =>
                  list.map((row, idx) =>
                    idx === i ? { ...row, unitAmount: Number(e.target.value) } : row,
                  ),
                )
              }
            />
          </div>
        ))}
        <div className="toolbar">
          <button
            type="button"
            onClick={() =>
              setItems((list) => [...list, { description: '', quantity: 1, unitAmount: 0 }])
            }
          >
            Add line
          </button>
          <strong>Client preview total: {total.toFixed(2)}</strong>
          <button type="button" onClick={() => void saveItems()} disabled={!quoteId}>
            Save to server
          </button>
          <button type="button" onClick={() => void accept()} disabled={!quoteId}>
            Mark accepted
          </button>
          <button type="button" onClick={() => void convert()} disabled={!quoteId}>
            Convert to booking
          </button>
          <Link to="/sales/bookings">View bookings</Link>
        </div>
      </div>
      {message ? <p className="state">{message}</p> : null}
      {error ? <p className="form-error">{error}</p> : null}
    </div>
  );
}
