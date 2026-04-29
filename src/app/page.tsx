import { DUMMY_CATEGORIES } from '../lib/data';
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <section style={{ backgroundColor: 'var(--surface)', padding: '4rem 0', borderBottom: '1px solid var(--border)', textAlign: 'center' }}>
        <div className="container animate-fade-in">
          <h1 style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--primary)' }}>Reba Glass N Ply</h1>
          <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', color: 'var(--text-muted)' }}>
            Discover our curated catalogue of high-grade glass, commercial, marine and decorative plywood. Tailored for perfection.
          </p>
        </div>
      </section>

      <section className="container" style={{ padding: '4rem 2rem' }}>
        <h2 className="mb-4">Browse Categories</h2>
        <div className="grid grid-cols-3">
          {DUMMY_CATEGORIES.map((cat, i) => (
            <Link href={`/category/${cat.slug}`} key={cat.id} className="card animate-fade-in" style={{ animationDelay: `${i * 0.1}s`, textDecoration: 'none', display: 'block', padding: 0, overflow: 'hidden' }}>
              <div style={{ width: '100%', height: '200px', backgroundColor: '#e2e8f0', backgroundImage: `url(${cat.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem' }}>{cat.name}</h3>
                <p style={{ margin: 0 }}>{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
