import './StateBlocks.css';

export function Spinner({ label = 'Loading…' }) {
  return (
    <div className="nq-state" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

export function EmptyState({ title = 'Nothing found', message, action }) {
  return (
    <div className="nq-state nq-state--empty">
      <h3>{title}</h3>
      {message ? <p>{message}</p> : null}
      {action}
    </div>
  );
}

export function ErrorState({ title = 'Something went wrong', message, onRetry }) {
  return (
    <div className="nq-state nq-state--error" role="alert">
      <h3>{title}</h3>
      {message ? <p>{message}</p> : null}
      {onRetry ? (
        <button type="button" className="btn btn--primary" onClick={onRetry}>
          Try again
        </button>
      ) : null}
    </div>
  );
}

export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="nq-skeleton-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="nq-skeleton-card" aria-hidden="true">
          <div className="nq-skeleton nq-skeleton--media" />
          <div className="nq-skeleton nq-skeleton--line" />
          <div className="nq-skeleton nq-skeleton--line short" />
        </div>
      ))}
    </div>
  );
}
