export default function SortSelect({ id = 'sort-by', value, onChange, options }) {
  const opts = options || [
    { value: 'featured', label: 'Featured' },
    { value: 'price-asc', label: 'Price: low to high' },
    { value: 'price-desc', label: 'Price: high to low' },
    { value: 'name-asc', label: 'Name A–Z' },
  ];

  return (
    <div className="nq-sort">
      <label htmlFor={id}>Sort by</label>
      <select id={id} className="form-input" value={value} onChange={(e) => onChange(e.target.value)}>
        {opts.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
