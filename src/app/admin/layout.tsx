'use client';

import { Settings, FolderKanban, Component, Package, LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  // If we are on the login page, don't show the sidebar
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    await fetch('/api/auth/login', { method: 'DELETE' });
    router.push('/admin/login');
    router.refresh();
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: Settings },
    { name: 'Categories', path: '/admin/categories', icon: FolderKanban },
    { name: 'Subcategories', path: '/admin/subcategories', icon: Component },
    { name: 'Products', path: '/admin/products', icon: Package },
  ];

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar" style={{ position: 'sticky', top: '72px', height: 'calc(100vh - 72px)' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '2rem', paddingLeft: '1rem', color: 'var(--primary)' }}>Admin Portal</h2>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                href={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: isActive ? 'rgba(139, 90, 43, 0.1)' : 'transparent',
                  color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                  fontWeight: isActive ? 600 : 500,
                  transition: 'var(--transition)'
                }}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            )
          })}

          <button 
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'transparent',
              color: '#ef4444',
              fontWeight: 500,
              border: 'none',
              cursor: 'pointer',
              marginTop: 'auto',
              textAlign: 'left'
            }}
          >
            <LogOut size={18} />
            Logout
          </button>
        </nav>
      </aside>

      <main className="admin-content">
        {children}
      </main>
    </div>
  );
}
