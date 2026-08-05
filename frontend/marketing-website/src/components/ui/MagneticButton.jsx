import { useRef } from 'react';
import { Link } from 'react-router-dom';
import './MagneticButton.css';

export default function MagneticButton({
  children,
  to,
  href,
  type = 'button',
  className = '',
  variant = 'primary',
  onClick,
  disabled,
  ...rest
}) {
  const ref = useRef(null);
  const classes = `btn btn--${variant} nq-magnetic ${className}`.trim();

  const onMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!ref.current || window.innerWidth < 900) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate3d(${x * 0.16}px, ${y * 0.2}px, 0)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate3d(0,0,0)';
  };

  const content = (
    <>
      <span className="nq-magnetic__label">{children}</span>
      <span className="nq-magnetic__shine" aria-hidden="true" />
    </>
  );

  const handlers = { onMouseMove: onMove, onMouseLeave: onLeave, onClick, ...rest };

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...handlers}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...handlers}>
        {content}
      </a>
    );
  }

  return (
    <button ref={ref} type={type} disabled={disabled} className={classes} {...handlers}>
      {content}
    </button>
  );
}
