'use client';

import { useState } from 'react';
import { DUMMY_CATEGORIES, Category } from '../../../lib/data';
import { Trash2, Plus } from 'lucide-react';

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>(DUMMY_CATEGORIES);
  const [formData, setFormData] = useState({ name: '', description: '', slug: '', image: '' });

  const handleDelete = (id: string) => {
    setCategories(categories.filter(c => c.id !== id));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    const newCategory: Category = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      description: formData.description,
      slug: formData.slug || formData.name.toLowerCase().replace(/\s+/g, '-'),
      image: formData.image || 'https://images.unsplash.com/photo-1542398514-6101c5ccbf0e?auto=format&fit=crop&q=80&w=800'
    };

    setCategories([newCategory, ...categories]);
    setFormData({ name: '', description: '', slug: '', image: '' });
  };

  return (
    <div className="animate-fade-in">
      <div className="flex-between mb-4">
        <h2>Manage Categories</h2>
      </div>

      <div className="grid grid-cols-2" style={{ gap: '2rem' }}>
        <div className="card" style={{ height: 'fit-content' }}>
          <h3 className="mb-2">Add New Category</h3>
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
              <Plus size={16} /> Add Category
            </button>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {categories.map((cat) => (
            <div key={cat.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-sm)', backgroundImage: `url(${cat.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div>
                  <h4 style={{ margin: 0 }}>{cat.name}</h4>
                  <p style={{ margin: 0, fontSize: '0.875rem' }}>/{cat.slug}</p>
                </div>
              </div>
              <button 
                onClick={() => handleDelete(cat.id)}
                className="btn btn-outline" 
                style={{ color: '#ef4444', border: 'none', padding: '0.5rem' }}
                aria-label="Delete"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          {categories.length === 0 && <p>No categories found.</p>}
        </div>
      </div>
    </div>
  );
}
