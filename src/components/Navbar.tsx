'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, ShoppingCart, User, LayoutDashboard } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Navbar() {
  const pathname = usePathname();
  const getCartCount = useStore((s) => s.getCartCount);
  const isAuthenticated = useStore((s) => s.isAuthenticated);
  const cartCount = getCartCount();

  const links = [
    { href: '/', icon: Home, label: 'Inicio' },
    { href: '/catalog', icon: Search, label: 'Catálogo' },
    { href: '/cart', icon: ShoppingCart, label: 'Carrito', badge: cartCount },
    { href: isAuthenticated ? '/profile' : '/login', icon: User, label: 'Perfil' },
  ];

  if (pathname.startsWith('/admin')) return null;

  return (
    <>
      {/* Desktop navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 hidden border-b border-border bg-surface/80 backdrop-blur-xl md:block">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-orange-500">
              <ShoppingCart className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-white">DeliveryApp</span>
          </Link>

          <div className="flex items-center gap-1">
            {links.map(({ href, icon: Icon, label, badge }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                    active
                      ? 'bg-red-500/10 text-red-400'
                      : 'text-gray-400 hover:bg-surface-hover hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                  {badge ? (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                      {badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
            <Link
              href="/admin"
              className="ml-2 flex items-center gap-2 rounded-xl bg-surface-hover px-4 py-2 text-sm font-medium text-gray-400 transition-all hover:text-white"
            >
              <LayoutDashboard className="h-4 w-4" />
              Admin
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile bottom navbar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-surface/90 backdrop-blur-xl md:hidden">
        <div className="flex items-center justify-around py-2">
          {links.map(({ href, icon: Icon, label, badge }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`relative flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-medium transition-all ${
                  active ? 'text-red-400' : 'text-gray-500'
                }`}
              >
                <Icon className="h-5 w-5" />
                {label}
                {badge ? (
                  <span className="absolute -top-1 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white">
                    {badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
