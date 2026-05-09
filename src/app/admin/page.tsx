'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  Clock,
  CheckCircle,
  Truck,
  ArrowLeft,
} from 'lucide-react';
import { useStore } from '../../store/useStore';

export default function AdminDashboard() {
  const orders = useStore((s) => s.orders);
  const products = useStore((s) => s.products);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const todayOrders = orders.filter(
    (o) => new Date(o.createdAt).toDateString() === new Date().toDateString()
  );
  const todayRevenue = todayOrders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  const deliveredOrders = orders.filter((o) => o.status === 'delivered').length;

  const topProducts = products
    .map((p) => ({
      ...p,
      sold: orders.reduce(
        (sum, o) =>
          sum + o.items.filter((i) => i.productId === p.id).reduce((s, i) => s + i.quantity, 0),
        0
      ),
    }))
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);

  if (!authenticated) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center px-4 animate-fade-in">
        <div className="w-full max-w-sm">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10">
              <LayoutDashboard className="h-7 w-7 text-red-400" />
            </div>
            <h1 className="text-xl font-bold text-white">Panel de Administrador</h1>
            <p className="mt-1 text-sm text-gray-500">Ingresa la contraseña de acceso</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (password === 'admin123') setAuthenticated(true);
            }}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mb-4 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none focus:border-red-500/50"
              placeholder="Contraseña"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-red-500 py-3 text-sm font-semibold text-white transition-all hover:bg-red-600"
            >
              Acceder
            </button>
            <p className="mt-3 text-center text-xs text-gray-600">
              Contraseña: admin123
            </p>
          </form>
          <Link
            href="/"
            className="mt-4 flex items-center justify-center gap-1 text-sm text-gray-500 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Ingresos Totales',
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-green-400 bg-green-400/10',
    },
    {
      title: 'Ventas Hoy',
      value: `$${todayRevenue.toFixed(2)}`,
      icon: TrendingUp,
      color: 'text-blue-400 bg-blue-400/10',
    },
    {
      title: 'Pedidos Totales',
      value: orders.length.toString(),
      icon: ShoppingCart,
      color: 'text-orange-400 bg-orange-400/10',
    },
    {
      title: 'Productos',
      value: products.length.toString(),
      icon: Package,
      color: 'text-purple-400 bg-purple-400/10',
    },
  ];

  return (
    <div className="animate-fade-in px-4 py-6 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            <p className="mt-1 text-sm text-gray-500">Panel de administración</p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/admin/products"
              className="rounded-xl bg-surface px-4 py-2 text-sm font-medium text-gray-400 transition-all hover:bg-surface-hover hover:text-white"
            >
              Productos
            </Link>
            <Link
              href="/admin/orders"
              className="rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-red-600"
            >
              Pedidos {pendingOrders > 0 && `(${pendingOrders})`}
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {statCards.map(({ title, value, icon: Icon, color }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-surface p-5"
            >
              <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="text-xs text-gray-500">{title}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Recent Orders */}
          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Pedidos Recientes</h3>
              <Link
                href="/admin/orders"
                className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300"
              >
                Ver todos <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
            {orders.length === 0 ? (
              <p className="py-8 text-center text-sm text-gray-500">Sin pedidos aún</p>
            ) : (
              <div className="space-y-3">
                {orders.slice(0, 5).map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between rounded-xl bg-background p-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">
                        {order.customerName}
                      </p>
                      <p className="text-xs text-gray-500">
                        {order.items.length} producto{order.items.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">
                        ${order.total.toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {order.status === 'pending' && '🟡 Pendiente'}
                        {order.status === 'preparing' && '🔵 Preparando'}
                        {order.status === 'on_the_way' && '🟠 En camino'}
                        {order.status === 'delivered' && '🟢 Entregado'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Top Products */}
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h3 className="mb-4 text-lg font-bold text-white">Productos Más Vendidos</h3>
            {topProducts.every((p) => p.sold === 0) ? (
              <p className="py-8 text-center text-sm text-gray-500">Sin ventas aún</p>
            ) : (
              <div className="space-y-3">
                {topProducts.map((p, i) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-3 rounded-xl bg-background p-3"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-hover text-xs font-bold text-gray-400">
                      {i + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">{p.name}</p>
                      <p className="text-xs text-gray-500">${p.price.toFixed(2)}</p>
                    </div>
                    <p className="text-sm font-bold text-white">{p.sold} vendidos</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-border bg-surface p-4 text-center">
            <Clock className="mx-auto mb-2 h-6 w-6 text-yellow-400" />
            <p className="text-2xl font-bold text-white">{pendingOrders}</p>
            <p className="text-xs text-gray-500">Pendientes</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-4 text-center">
            <Package className="mx-auto mb-2 h-6 w-6 text-blue-400" />
            <p className="text-2xl font-bold text-white">
              {orders.filter((o) => o.status === 'preparing').length}
            </p>
            <p className="text-xs text-gray-500">Preparando</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-4 text-center">
            <Truck className="mx-auto mb-2 h-6 w-6 text-orange-400" />
            <p className="text-2xl font-bold text-white">
              {orders.filter((o) => o.status === 'on_the_way').length}
            </p>
            <p className="text-xs text-gray-500">En Camino</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-4 text-center">
            <CheckCircle className="mx-auto mb-2 h-6 w-6 text-green-400" />
            <p className="text-2xl font-bold text-white">{deliveredOrders}</p>
            <p className="text-xs text-gray-500">Entregados</p>
          </div>
        </div>
      </div>
    </div>
  );
}
