import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../Header';
import Footer from '../Footer';
import StructuredData from '../ui/StructuredData';
import ScrollToTop from './ScrollToTop';
import './MainLayout.css';

export default function MainLayout({ children }) {
  const { pathname } = useLocation();
  const mainRef = useRef(null);

  useEffect(() => {
    const el = mainRef.current;
    if (!el) return undefined;
    el.classList.remove('nq-page-enter');
    // Force reflow so the enter animation can restart on navigation.
    void el.offsetWidth;
    el.classList.add('nq-page-enter');
    return undefined;
  }, [pathname]);

  return (
    <div className="nq-layout">
      <StructuredData />
      <ScrollToTop />
      <a href="#main-content" className="nq-skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content" ref={mainRef} className="nq-main nq-page-enter">
        {children}
      </main>
      <Footer />
    </div>
  );
}
