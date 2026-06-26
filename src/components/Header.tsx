'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, User } from 'lucide-react';

import { siteConfig } from '@/lib/config';
import { useUser } from '@/contexts/user-context';
import LoginModal from '@/components/LoginModal';

/** Routes whose first section is a full-bleed dark hero (header starts transparent). */
function routeHasDarkHero(pathname: string): boolean {
  return pathname === '/' || pathname.startsWith('/vehicles/');
}

/**
 * Site header / nav. Transparent over a dark hero, solid white on scroll.
 */
export default function Header() {
  const pathname = usePathname();
  const overHero = routeHasDarkHero(pathname);
  const { user, logout } = useUser();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || !overHero || mobileOpen;
  const textClass = solid ? 'text-ink' : 'text-white';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid ? 'bg-background/95 backdrop-blur-md border-b border-border' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-page items-center justify-between px-6 h-14">
          {/* Wordmark */}
          <Link href="/" className={`font-heading text-2xl font-bold tracking-tight ${textClass}`}>
            {siteConfig.brand.name}
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 lg:flex">
            {siteConfig.navigation.mainMenu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-nav font-medium transition-opacity hover:opacity-60 ${textClass}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {user?.isLoggedIn ? (
              <div className="hidden items-center gap-3 sm:flex">
                <span className={`text-sm ${textClass} opacity-80`}>{user.email}</span>
                <button
                  onClick={logout}
                  className={`text-nav font-medium underline underline-offset-4 ${textClass} hover:opacity-60`}
                >
                  Log out
                </button>
              </div>
            ) : (
              <button
                onClick={() => setLoginOpen(true)}
                className={`hidden items-center gap-1.5 text-nav font-medium sm:inline-flex ${textClass} hover:opacity-60`}
              >
                <User className="h-4 w-4" />
                Sign in
              </button>
            )}

            <Link
              href="/build/ridge"
              className="hidden rounded-full bg-accent px-5 py-2.5 text-nav font-semibold text-white transition-colors hover:bg-accent-hover sm:inline-flex"
            >
              Build &amp; Price
            </Link>

            <button
              onClick={() => setMobileOpen((o) => !o)}
              className={`lg:hidden ${textClass}`}
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-border bg-background lg:hidden">
            <div className="space-y-1 px-6 py-4">
              {siteConfig.navigation.mainMenu.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-ink font-medium"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3">
                {user?.isLoggedIn ? (
                  <button onClick={logout} className="text-sm text-accent underline underline-offset-4">
                    Log out ({user.email})
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      setLoginOpen(true);
                    }}
                    className="text-sm text-accent underline underline-offset-4"
                  >
                    Sign in
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
