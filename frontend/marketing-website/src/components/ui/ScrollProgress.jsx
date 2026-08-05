import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import './ScrollProgress.css';

export default function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <motion.div
      className="nq-scroll-progress"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
