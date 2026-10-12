/**
 * Clear inventory / pricing honesty notice for Open Entry catalogue pages.
 */
export default function InventoryNotice({
  tone = 'indicative',
  className = '',
}) {
  const copy =
    tone === 'demo'
      ? 'Catalogue items shown here are demonstration / curated listings for enquiry — not live booking inventory with instant confirmation.'
      : 'Prices and availability shown are indicative. Submit a quote request for advisor-confirmed options. This is not an instant online booking.';

  return (
    <aside className={`nq-inventory-notice ${className}`.trim()} role="note">
      <p className="section__eyebrow" style={{ marginBottom: '0.35rem' }}>Pricing & inventory</p>
      <p style={{ margin: 0, color: 'var(--nq-muted)', fontSize: '0.95rem', lineHeight: 1.55 }}>{copy}</p>
    </aside>
  );
}
