'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Clock, Package, Truck, CheckCircle, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Order } from '../../data/products';

const statusConfig: Record<Order['status'], { label: string; color: string; icon: typeof Clock }> = {
  pending: { label: 'Pendiente', color: 'text-yellow-400 bg-yellow-400/10', icon: Clock },
  preparing: { label: 'En preparación', color: 'text-blue-400 bg-blue-400/10', icon: Package },
  on_the_way: { label: 'En camino', color: 'text-orange-400 bg-orange-400/10', icon: Truck },
  delivered: { label: 'Entregado', color: 'text-green-400 bg-green-400/10', icon: CheckCircle },
};

export default function OrderHistoryPage() {
  const orders = useStore((s) => s.orders);

  if (orders.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 animate-fade-in">
        <ShoppingBag className="mb-4 h-16 w-16 text-gray-600" />
        <h2 className="mb-2 text-xl font-bold text-white">Sin pedidos</h2>
        <p className="mb-6 text-sm text-gray-500">Aún no has realizado ningún pedido</p>
        <Link
          href="/catalog"
          className="rounded-2xl bg-red-500 px-6 py-3 text-sm font-semibold text-white"
        >
          Ver Catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in px-4 py-6 md:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/profile"
          className="mb-6 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Mi perfil
        </Link>

        <h1 className="mb-6 text-3xl font-bold text-white">Mis Pedidos</h1>

        <div className="space-y-4">
          {orders.map((order) => {
            const status = statusConfig[order.status];
            const StatusIcon = status.icon;
            return (
              <div
                key={order.id}
                className="rounded-2xl border border-border bg-surface p-6 transition-all hover:border-red-500/20"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-mono text-gray-500">{order.id}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString('es-MX', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${status.color}`}
                  >
                    <StatusIcon className="h-3.5 w-3.5" />
                    {status.label}
                  </div>
                </div>

                <div className="mb-4 flex -space-x-2">
                  {order.items.slice(0, 4).map((item) => (
                    <div
                      key={item.productId}
                      className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-surface"
                    >
                      <Image
                        src={item.productImage}
                        alt={item.productName}
                        fill
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                  ))}
                  {order.items.length > 4 && (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-surface bg-surface-hover text-xs font-medium text-gray-400">
                      +{order.items.length - 4}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">
                    {order.items.length} producto{order.items.length !== 1 ? 's' : ''}
                  </span>
                  <span className="text-lg font-bold text-white">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
