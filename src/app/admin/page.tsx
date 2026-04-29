import { DUMMY_CATEGORIES, DUMMY_PRODUCTS } from '../../lib/data';
import Link from 'next/link';
import { Package, FolderKanban } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="animate-fade-in">
      <h1 className="mb-4">Dashboard Overview</h1>

      <div className="grid grid-cols-2">
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ padding: '1rem', backgroundColor: 'rgba(139, 90, 43, 0.1)', color: 'var(--primary)', borderRadius: 'var(--radius-md)' }}>
            <FolderKanban size={32} />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '2rem' }}>{DUMMY_CATEGORIES.length}</h2>
            <p style={{ margin: 0 }}>Total Categories</p>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ padding: '1rem', backgroundColor: 'rgba(139, 90, 43, 0.1)', color: 'var(--primary)', borderRadius: 'var(--radius-md)' }}>
            <Package size={32} />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '2rem' }}>{DUMMY_PRODUCTS.length}</h2>
            <p style={{ margin: 0 }}>Total Products</p>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h2 className="mb-4">Quick Actions</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link href="/admin/categories" className="btn btn-primary">Manage Categories</Link>
          <Link href="/admin/products" className="btn btn-outline">Manage Products</Link>
        </div>
      </div>
    </div>
  );
}
