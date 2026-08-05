import { useState } from 'react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import { faqs } from '../data/content';

export default function FAQ() {
  const categories = [...new Set(faqs.map((f) => f.category))];
  const [openId, setOpenId] = useState(null);

  const toggle = (index) => {
    setOpenId(openId === index ? null : index);
  };

  return (
    <>
      <SEO
        title="FAQ"
        description="Frequently asked questions about Neptune Quest cruises, flights, packages, booking process and escrow-protected arrival."
        path="/faq"
      />

      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        subtitle="Answers about booking, cabins, flights from Nairobi, payments and travel support."
        image="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1920&h=900&fit=crop"
        compact
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          {categories.map((category) => (
            <div key={category} style={{ marginBottom: '2.5rem' }}>
              <h2>{category}</h2>
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                {faqs
                  .filter((f) => f.category === category)
                  .map((faq) => {
                    const globalIndex = faqs.indexOf(faq);
                    const isOpen = openId === globalIndex;
                    return (
                      <div
                        key={faq.question}
                        style={{
                          border: '1px solid var(--nq-border)',
                          borderRadius: 'var(--nq-radius-sm)',
                          background: 'var(--nq-white)',
                          overflow: 'hidden',
                        }}
                      >
                        <h3 style={{ margin: 0 }}>
                          <button
                            type="button"
                            onClick={() => toggle(globalIndex)}
                            aria-expanded={isOpen}
                            style={{
                              width: '100%',
                              textAlign: 'left',
                              padding: '1rem 1.25rem',
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              fontFamily: 'var(--nq-font-display)',
                              fontSize: '1rem',
                              color: 'var(--nq-navy)',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '1rem',
                            }}
                          >
                            {faq.question}
                            <span aria-hidden="true" style={{ color: 'var(--nq-gold)', flexShrink: 0 }}>
                              {isOpen ? '−' : '+'}
                            </span>
                          </button>
                        </h3>
                        {isOpen && (
                          <div style={{ padding: '0 1.25rem 1.25rem', color: 'var(--nq-muted)' }}>
                            <p style={{ margin: 0 }}>{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
