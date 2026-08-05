import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import Header from '../Header';
import Footer from '../Footer';
import StructuredData from '../ui/StructuredData';
import ScrollToTop from './ScrollToTop';
import ScrollProgress from '../ui/ScrollProgress';
import WhatsAppFloat from '../ui/WhatsAppFloat';
import './MainLayout.css';

export default function MainLayout({ children }) {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = mainRef.current;
    if (!el || reduce) return undefined;
    el.classList.remove('nq-page-enter');
    void el.offsetWidth;
    el.classList.add('nq-page-enter');
    return undefined;
  }, [pathname, reduce]);

  return (
    <div className="nq-layout">
      <StructuredData />
      <ScrollToTop />
      <ScrollProgress />
      <a href="#main-content" className="nq-skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content" ref={mainRef} className="nq-main">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
