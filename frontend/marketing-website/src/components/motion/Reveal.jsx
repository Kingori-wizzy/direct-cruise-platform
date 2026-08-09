import { Children, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { fadeUp, staggerContainer, viewportOnce } from '../../motion/variants';

export function Reveal({ children, className = '', delay = 0, as = 'div', variants = fadeUp, style }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;

  if (reduce) {
    const Static = as === 'div' ? 'div' : as;
    return <Static className={className} style={style}>{children}</Static>;
  }

  return (
    <Tag
      className={className}
      style={style}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
}

export function Stagger({ children, className = '', style }) {
  const reduce = useReducedMotion();
  const count = Children.count(children);

  // Keep the full sequence under ~1.2s no matter how many results are rendered.
  const variants = useMemo(() => {
    if (count <= 12) return staggerContainer;
    return {
      hidden: {},
      visible: { transition: { staggerChildren: 1.2 / count, delayChildren: 0.08 } },
    };
  }, [count]);

  if (reduce) {
    return <div className={className} style={style}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      style={style}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className = '', variants = fadeUp }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}
