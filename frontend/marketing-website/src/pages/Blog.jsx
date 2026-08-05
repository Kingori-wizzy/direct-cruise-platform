import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import { blogPosts } from '../data/content';

export default function Blog() {
  return (
    <>
      <SEO
        title="Blog"
        description="Mediterranean cruise planning tips, cabin guides, destination insights and travel advice from Neptune Quest."
        path="/blog"
      />

      <PageHero
        eyebrow="Journal"
        title="Neptune Quest Blog"
        subtitle="Planning guides, destination stories and trust-first travel insights."
        image="https://images.unsplash.com/photo-1548574505-5e239809ee19?w=1920&h=900&fit=crop"
        compact
      />

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {blogPosts.map((post) => (
              <Link key={post.id} to={`/blog/${post.id}`} className="home-blog-card">
                <img src={post.image} alt="" loading="lazy" />
                <div className="home-blog-card__body">
                  <p className="home-blog-card__meta">{post.category} · {post.date}</p>
                  <h2 style={{ fontSize: '1.15rem' }}>{post.title}</h2>
                  <p style={{ flex: 1 }}>{post.excerpt}</p>
                  <span className="section__eyebrow">Read article</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
