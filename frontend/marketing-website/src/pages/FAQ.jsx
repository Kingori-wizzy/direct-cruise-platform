import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import { Reveal } from '../components/motion/Reveal';
import { faqs } from '../data/content';

export default function FAQ() {
  const categories = [...new Set(faqs.map((f) => f.category))];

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
        videoKey="ocean"
      />

      <section className="section home-band">
        <div className="container" style={{ maxWidth: '800px' }}>
          {categories.map((category) => (
            <Reveal key={category} style={{ marginBottom: '2.5rem' }}>
              <h2>{category}</h2>
              <div>
                {faqs
                  .filter((f) => f.category === category)
                  .map((faq) => (
                    <details key={faq.question} className="nq-faq-item">
                      <summary>{faq.question}</summary>
                      <div className="nq-faq-item__body">
                        <p style={{ margin: 0 }}>{faq.answer}</p>
                      </div>
                    </details>
                  ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
