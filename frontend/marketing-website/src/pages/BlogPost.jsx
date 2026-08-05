import { Link, useParams } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import { getPostById } from '../data/content';

export default function BlogPost() {
  const { id } = useParams();
  const post = getPostById(id);

  if (!post) {
    return (
      <section className="section">
        <div className="container">
          <h1>Article not found</h1>
          <p>This blog post may have been moved or removed.</p>
          <Link to="/blog" className="btn btn--primary">Back to blog</Link>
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

      <article className="section">
        <div className="container" style={{ maxWidth: '720px' }}>
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--nq-border)' }}>
            <p className="section__eyebrow">Plan your voyage</p>
            <p>Ready to turn inspiration into an itinerary? Our advisors are here to help.</p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
              <Link to="/request-quote" className="btn btn--primary">Request Quote</Link>
              <Link to="/blog" className="btn btn--ghost">More articles</Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
