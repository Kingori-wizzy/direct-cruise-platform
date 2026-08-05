import { Component } from 'react';
import { brand } from '../../brand/brand';

/**
 * Catches render/chunk load failures so the SPA does not leave a blank screen.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('Neptune Quest UI error:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="section">
          <div className="container" style={{ textAlign: 'center', maxWidth: '36rem' }}>
            <p className="section__eyebrow">Something went wrong</p>
            <h1 className="section__title">We could not load this page</h1>
            <p className="section__lead">
              Please refresh and try again. If the problem continues, email{' '}
              <a href={`mailto:${brand.email}`}>{brand.email}</a> or call{' '}
              <a href={brand.phoneHref}>{brand.phone}</a>.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              <button type="button" className="btn btn--primary" onClick={() => window.location.assign('/')}>
                Return home
              </button>
              <button type="button" className="btn btn--outline" onClick={() => window.location.reload()}>
                Refresh page
              </button>
            </div>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
