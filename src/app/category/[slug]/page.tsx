import { DUMMY_CATEGORIES, DUMMY_PRODUCTS, DUMMY_SUBCATEGORIES } from '../../../lib/data';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = DUMMY_CATEGORIES.find(c => c.slug === params.slug);
  
  if (!category) {
    notFound();
  }

  // Find subcategories belonging to this category
  const subcategories = DUMMY_SUBCATEGORIES.filter(sc => sc.categoryId === category.id);
  // Find loose products belonging directly to this category, but NOT inside a subcategory
  const looseProducts = DUMMY_PRODUCTS.filter(p => p.categoryId === category.id && !p.subCategoryId);

  return (
    <div className="container" style={{ padding: '4rem 2rem' }}>
      <Link href="/" className="btn btn-outline mb-4" style={{ display: 'inline-flex', gap: '0.5rem' }}>
        <ArrowLeft size={16} /> Back to Home
      </Link>
      
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>{category.name}</h1>
        <p style={{ fontSize: '1.25rem' }}>{category.description}</p>
      </div>

      {subcategories.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-4">Sub Categories</h2>
          <div className="grid grid-cols-3">
            {subcategories.map((sub, i) => (
              <Link href={`/subcategory/${sub.slug}`} key={sub.id} className="card animate-fade-in" style={{ animationDelay: `${i * 0.1}s`, textDecoration: 'none', display: 'block', padding: 0, overflow: 'hidden' }}>
                <div style={{ width: '100%', height: '200px', backgroundColor: 'var(--border)', backgroundImage: `url(${sub.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem' }}>{sub.name}</h3>
                  <p style={{ margin: 0 }}>{sub.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {looseProducts.length > 0 && (
        <section>
          <h2 className="mb-4">Products in {category.name}</h2>
          <div className="grid grid-cols-3">
            {looseProducts.map((product, i) => (
              <Link href={`/product/${product.id}`} key={product.id} className="card animate-fade-in" style={{ animationDelay: `${i * 0.1}s`, textDecoration: 'none', display: 'block', padding: 0, overflow: 'hidden' }}>
                <div style={{ width: '100%', height: '250px', backgroundColor: 'var(--border)', backgroundImage: `url(${product.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{product.name}</h3>
                  <p style={{ margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {product.description}
                  </p>
                  <div style={{ marginTop: '1rem', color: 'var(--primary)', fontWeight: 600, fontSize: '0.875rem' }}>View Details &rarr;</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {subcategories.length === 0 && looseProducts.length === 0 && (
        <div style={{ padding: '4rem', textAlign: 'center', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-lg)' }}>
          <p>No subcategories or products found in this category.</p>
        </div>
      )}
    </div>
  );
}
