import { DUMMY_PRODUCTS, DUMMY_SUBCATEGORIES, DUMMY_CATEGORIES } from '../../../lib/data';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function SubCategoryPage({ params }: { params: { slug: string } }) {
  const subCategory = DUMMY_SUBCATEGORIES.find(sc => sc.slug === params.slug);
  
  if (!subCategory) {
    notFound();
  }

  const parentCategory = DUMMY_CATEGORIES.find(c => c.id === subCategory.categoryId);
  const products = DUMMY_PRODUCTS.filter(p => p.subCategoryId === subCategory.id);

  return (
    <div className="container" style={{ padding: '4rem 2rem' }}>
      <Link href={`/category/${parentCategory?.slug || ''}`} className="btn btn-outline mb-4" style={{ display: 'inline-flex', gap: '0.5rem' }}>
        <ArrowLeft size={16} /> Back to {parentCategory?.name || 'Category'}
      </Link>
      
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>{subCategory.name}</h1>
        <p style={{ fontSize: '1.25rem' }}>{subCategory.description}</p>
      </div>

      {products.length === 0 ? (
        <div style={{ padding: '4rem', textAlign: 'center', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-lg)' }}>
          <p>No products found in this subcategory.</p>
        </div>
      ) : (
        <div className="grid grid-cols-3">
          {products.map((product, i) => (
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
      )}
    </div>
  );
}
