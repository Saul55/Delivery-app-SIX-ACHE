'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  User,
  Mail,
  Phone,
  ShoppingBag,
  Heart,
  Settings,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '../../store/useStore';

export default function ProfilePage() {
  const router = useRouter();
  const user = useStore((s) => s.user);
  const isAuthenticated = useStore((s) => s.isAuthenticated);
  const logout = useStore((s) => s.logout);
  const orders = useStore((s) => s.orders);
  const favorites = useStore((s) => s.favorites);

  if (!isAuthenticated || !user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 animate-fade-in">
        <User className="mb-4 h-16 w-16 text-gray-600" />
        <h2 className="mb-2 text-xl font-bold text-white">Inicia sesión</h2>
        <p className="mb-6 text-sm text-gray-500">
          Accede a tu perfil y historial de pedidos
        </p>
        <Link
          href="/login"
          className="rounded-2xl bg-red-500 px-6 py-3 text-sm font-semibold text-white"
        >
          Iniciar Sesión
        </Link>
      </div>
    );
  }

  const menuItems = [
    {
      icon: ShoppingBag,
      label: 'Mis Pedidos',
      desc: `${orders.length} pedido${orders.length !== 1 ? 's' : ''}`,
      href: '/order-history',
    },
    {
      icon: Heart,
      label: 'Favoritos',
      desc: `${favorites.length} producto${favorites.length !== 1 ? 's' : ''}`,
      href: '/catalog',
    },
    {
      icon: Settings,
      label: 'Configuración',
      desc: 'Ajustes de la cuenta',
      href: '#',
    },
  ];

  return (
    <div className="animate-fade-in px-4 py-6 md:px-6">
      <div className="mx-auto max-w-2xl">
        {/* Profile header */}
        <div className="mb-8 flex items-center gap-4 rounded-2xl border border-border bg-surface p-6">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-orange-500 text-2xl font-bold text-white">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">{user.name}</h1>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Mail className="h-3.5 w-3.5" />
              {user.email}
            </div>
            {user.phone && (
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="h-3.5 w-3.5" />
                {user.phone}
              </div>
            )}
          </div>
        </div>

        {/* Menu */}
        <div className="mb-6 space-y-2">
          {menuItems.map(({ icon: Icon, label, desc, href }) => (
            <Link
              key={label}
              href={href}
              className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-all hover:border-red-500/20"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10">
                <Icon className="h-5 w-5 text-red-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">{label}</p>
                <p className="text-xs text-gray-500">{desc}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-gray-600" />
            </Link>
          ))}
        </div>

        <button
          onClick={() => {
            logout();
            router.push('/');
          }}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/20 bg-red-500/5 py-3 text-sm font-medium text-red-400 transition-all hover:bg-red-500/10"
        >
          <LogOut className="h-4 w-4" />
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
}
