import { DUMMY_PRODUCTS, DUMMY_CATEGORIES, DUMMY_SUBCATEGORIES } from '../../../lib/data';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = DUMMY_PRODUCTS.find(p => p.id === params.id);
  
  if (!product) {
    notFound();
  }

  const category = DUMMY_CATEGORIES.find(c => c.id === product.categoryId);
  const subCategory = DUMMY_SUBCATEGORIES.find(sc => sc.id === product.subCategoryId);

  // If the product has a subcategory, navigating back throws to subcategory. Otherwise, category.
  const backLink = subCategory ? `/subcategory/${subCategory.slug}` : `/category/${category?.slug}`;
  const backLabel = subCategory ? subCategory.name : (category?.name || 'Category');

  return (
    <div className="container" style={{ padding: '4rem 2rem' }}>
      <Link href={backLink} className="btn btn-outline mb-4" style={{ display: 'inline-flex', gap: '0.5rem' }}>
        <ArrowLeft size={16} /> Back to {backLabel}
      </Link>
      
      <div className="card animate-fade-in" style={{ padding: '2rem', display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 400px', minHeight: '400px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--border)', backgroundImage: `url(${product.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        
        <div style={{ flex: '1 1 400px' }}>
          <div style={{ textTransform: 'uppercase', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
            {category?.name} {subCategory ? ` / ${subCategory.name}` : ''}
          </div>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--foreground)', marginBottom: '1rem' }}>{product.name}</h1>
          <div style={{ height: '4px', width: '40px', backgroundColor: 'var(--primary)', marginBottom: '1.5rem', borderRadius: '2px' }} />
          <p style={{ fontSize: '1.125rem', lineHeight: '1.8' }}>
            {product.description}
          </p>
          <div style={{ marginTop: '3rem', padding: '1.5rem', backgroundColor: 'rgba(148, 107, 84, 0.05)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(148, 107, 84, 0.1)' }}>
            <h3 style={{ fontSize: '1.125rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>Interested in this product?</h3>
            <p style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>Contact us for bulk orders, quotations, and availability.</p>
            <button className="btn btn-primary" style={{ width: '100%' }}>Enquire Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}
