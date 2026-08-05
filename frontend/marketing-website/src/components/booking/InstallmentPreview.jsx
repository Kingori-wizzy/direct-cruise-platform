import { useEffect, useMemo, useState } from 'react';
import { previewInstallments } from '../../services/api';
import './InstallmentPreview.css';

function buildLocalPlan(total, currency) {
  const installmentAmount = Math.round((total / 3) * 100) / 100;
  return {
    totalAmount: total,
    numberOfInstallments: 3,
    installmentAmount,
    currency,
    schedule: [1, 2, 3].map((n) => ({
      installmentNumber: n,
      amount: installmentAmount,
      dueDate: null,
      status: 'planned',
    })),
    note: 'Indicative 3-month split. Formal activation occurs during booking confirmation.',
  };
}

/**
 * Displays indicative 3-month installment split (System Concept §2A).
 */
export default function InstallmentPreview({ amount, currency = 'EUR', passengers = 1 }) {
  const total = Number(amount) * Number(passengers || 1);
  const localPlan = useMemo(
    () => (total > 0 ? buildLocalPlan(total, currency) : null),
    [total, currency]
  );
  const [apiPlan, setApiPlan] = useState(null);

  useEffect(() => {
    if (!total || total <= 0) return undefined;

    let cancelled = false;
    previewInstallments(total, currency)
      .then((data) => {
        if (!cancelled) setApiPlan(data?.data || data);
      })
      .catch(() => {
        /* keep local plan */
      });

    return () => {
      cancelled = true;
    };
  }, [total, currency]);

  const plan = apiPlan?.totalAmount === total ? apiPlan : localPlan;
  if (!plan) return null;

  return (
    <aside className="nq-installment" aria-labelledby="installment-heading">
      <p className="section__eyebrow">Flexible payment</p>
      <h3 id="installment-heading">3-Month Installment Plan</h3>
      <p className="nq-installment__lead">
        Spread {total.toLocaleString()} {currency}
        {passengers > 1 ? ` (${passengers} travellers)` : ''} across three planned payments.
      </p>
      <ul className="nq-installment__schedule">
        {(plan.schedule || []).map((row) => (
          <li key={row.installmentNumber}>
            <span>Payment {row.installmentNumber}</span>
            <strong>
              {Number(row.amount).toLocaleString()} {plan.currency || currency}
            </strong>
          </li>
        ))}
      </ul>
      <p className="nq-installment__note">{plan.note}</p>
    </aside>
  );
}
