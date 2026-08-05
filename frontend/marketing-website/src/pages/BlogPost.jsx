import { useParams } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import { Reveal } from '../components/motion/Reveal';
import MagneticButton from '../components/ui/MagneticButton';
import { getPostById } from '../data/content';

export default function BlogPost() {
  const { id } = useParams();
  const post = getPostById(id);

  if (!post) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Article not found</h1>
          <p>This blog post may have been moved or removed.</p>
          <MagneticButton to="/blog" variant="primary">Back to blog</MagneticButton>
        </div>
      </section>
    );
  }

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.id}`}
        image={post.image}
        type="article"
      />

      <PageHero
        eyebrow={post.category}
        title={post.title}
        subtitle={`${post.author} · ${new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`}
        image={post.image}
        compact
      />

      <article className="section home-band">
        <div className="container" style={{ maxWidth: '720px' }}>
          <Reveal>
            <div className="nq-glass-panel">
              {post.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div className="nq-glass-panel" style={{ marginTop: '2rem' }}>
              <p className="section__eyebrow">Plan your voyage</p>
              <p>Ready to turn inspiration into an itinerary? Our advisors are here to help.</p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                <MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>
                <MagneticButton to="/blog" variant="ghost">More articles</MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </article>
    </>
  );
}
