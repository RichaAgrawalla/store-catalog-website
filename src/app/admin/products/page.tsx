'use client';

import { useState } from 'react';
import { DUMMY_PRODUCTS, DUMMY_CATEGORIES, DUMMY_SUBCATEGORIES, Product } from '../../../lib/data';
import { Trash2, Plus } from 'lucide-react';

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>(DUMMY_PRODUCTS);
  const [formData, setFormData] = useState({ name: '', description: '', categoryId: '', subCategoryId: '', image: '' });

  const handleDelete = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.categoryId) return;

    const newProduct: Product = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      description: formData.description,
      categoryId: formData.categoryId,
      subCategoryId: formData.subCategoryId || undefined,
      image: formData.image || 'https://images.unsplash.com/photo-1542398514-6101c5ccbf0e?auto=format&fit=crop&q=80&w=800'
    };

    setProducts([newProduct, ...products]);
    setFormData({ name: '', description: '', categoryId: '', subCategoryId: '', image: '' });
  };

  // Filter subcategories based on selected category
  const availableSubCategories = DUMMY_SUBCATEGORIES.filter(sc => sc.categoryId === formData.categoryId);

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-4">
        <h2>Manage Products</h2>
      </div>

      <div className="grid grid-cols-2" style={{ gap: '2rem' }}>
        <div className="card" style={{ height: 'fit-content' }}>
          <h3 className="mb-2">Add New Product</h3>
          <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Name *</label>
              <input 
                type="text" 
                className="input" 
                value={formData.name} 
                onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                required 
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Category *</label>
              <select 
                className="input" 
                value={formData.categoryId} 
                onChange={(e) => {
                  setFormData({ ...formData, categoryId: e.target.value, subCategoryId: '' })
                }} 
                required
              >
                <option value="">Select Category</option>
                {DUMMY_CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            
            {formData.categoryId && (
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>SubCategory (Optional)</label>
                <select 
                  className="input" 
                  value={formData.subCategoryId} 
                  onChange={(e) => setFormData({ ...formData, subCategoryId: e.target.value })} 
                >
                  <option value="">None (Loose Product)</option>
                  {availableSubCategories.map(sc => (
                    <option key={sc.id} value={sc.id}>{sc.name}</option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Description</label>
              <textarea 
                className="input" 
                rows={3}
                value={formData.description} 
                onChange={(e) => setFormData({ ...formData, description: e.target.value })} 
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Image URL</label>
              <input 
                type="url" 
                className="input" 
                placeholder="https://..."
                value={formData.image} 
                onChange={(e) => setFormData({ ...formData, image: e.target.value })} 
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
              <Plus size={16} /> Add Product
            </button>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {products.map((product) => {
            const category = DUMMY_CATEGORIES.find(c => c.id === product.categoryId);
            const subCategory = DUMMY_SUBCATEGORIES.find(sc => sc.id === product.subCategoryId);
            
            return (
              <div key={product.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-sm)', backgroundImage: `url(${product.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                  <div>
                    <h4 style={{ margin: 0 }}>{product.name}</h4>
                    <p style={{ margin: 0, fontSize: '0.875rem' }}>
                      {category?.name} {subCategory ? ` / ${subCategory.name}` : ''}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => handleDelete(product.id)}
                  className="btn btn-outline" 
                  style={{ color: '#ef4444', border: 'none', padding: '0.5rem' }}
                  aria-label="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            )
          })}
          {products.length === 0 && <p>No products found.</p>}
        </div>
      </div>
    </div>
  );
}
