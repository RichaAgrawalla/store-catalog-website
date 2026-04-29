import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';
import Link from 'next/link';
import { Lock } from 'lucide-react';
import { ThemeProvider } from '../components/ThemeProvider';
import ThemeToggle from '../components/ThemeToggle';

const font = Outfit({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Reba Glass N Ply',
  description: 'High-quality glass, plywood and building materials catalogue.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={font.className}>
        <ThemeProvider attribute="data-theme" defaultTheme="light">
          <nav className="navbar">
            <div className="container navbar-container">
              <Link href="/" className="navbar-brand">
                <span style={{ color: 'var(--primary)' }}>Reba</span> Glass N Ply
              </Link>
              <div className="navbar-nav">
                <Link href="/" className="nav-link">Home</Link>
                <Link href="/admin" className="nav-link" aria-label="Admin">
                  <Lock size={20} />
                </Link>
                <ThemeToggle />
              </div>
            </div>
          </nav>
          <main>{children}</main>
          <footer style={{ borderTop: '1px solid var(--border)', padding: '2rem 0', marginTop: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <div className="container">
              <p>&copy; {new Date().getFullYear()} Reba Glass N Ply. All rights reserved.</p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
