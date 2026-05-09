'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Clock,
  Package,
  Truck,
  CheckCircle,
  ChevronDown,
} from 'lucide-react';
import { useStore } from '../../../store/useStore';
import { Order } from '../../../data/products';
import { useState } from 'react';

const statusOptions: { value: Order['status']; label: string; icon: typeof Clock; color: string }[] = [
  { value: 'pending', label: 'Pendiente', icon: Clock, color: 'text-yellow-400 bg-yellow-400/10' },
  { value: 'preparing', label: 'En preparación', icon: Package, color: 'text-blue-400 bg-blue-400/10' },
  { value: 'on_the_way', label: 'En camino', icon: Truck, color: 'text-orange-400 bg-orange-400/10' },
  { value: 'delivered', label: 'Entregado', icon: CheckCircle, color: 'text-green-400 bg-green-400/10' },
];

export default function AdminOrders() {
  const orders = useStore((s) => s.orders);
  const updateOrderStatus = useStore((s) => s.updateOrderStatus);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const filteredOrders = filter === 'all' ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="animate-fade-in px-4 py-6 md:px-6">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Dashboard
        </Link>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white">Pedidos</h1>
          <p className="mt-1 text-sm text-gray-500">
            {orders.length} pedido{orders.length !== 1 ? 's' : ''} en total
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setFilter('all')}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all ${
              filter === 'all'
                ? 'bg-red-500 text-white'
                : 'bg-surface text-gray-400 hover:bg-surface-hover'
            }`}
          >
            Todos ({orders.length})
          </button>
          {statusOptions.map((s) => {
            const count = orders.filter((o) => o.status === s.value).length;
            return (
              <button
                key={s.value}
                onClick={() => setFilter(s.value)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                  filter === s.value
                    ? 'bg-red-500 text-white'
                    : 'bg-surface text-gray-400 hover:bg-surface-hover'
                }`}
              >
                {s.label} ({count})
              </button>
            );
          })}
        </div>

        {filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Package className="mb-4 h-12 w-12 text-gray-600" />
            <h3 className="text-lg font-semibold text-white">Sin pedidos</h3>
            <p className="text-sm text-gray-500">No hay pedidos con este filtro</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const currentStatus = statusOptions.find((s) => s.value === order.status)!;
              const StatusIcon = currentStatus.icon;
              const isExpanded = expandedOrder === order.id;

              return (
                <div
                  key={order.id}
                  className="rounded-2xl border border-border bg-surface overflow-hidden transition-all hover:border-red-500/20"
                >
                  <button
                    onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                    className="flex w-full items-center justify-between p-6 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${currentStatus.color}`}
                      >
                        <StatusIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {order.customerName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {order.id} &middot;{' '}
                          {new Date(order.createdAt).toLocaleDateString('es-MX')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-lg font-bold text-white">
                        ${order.total.toFixed(2)}
                      </p>
                      <ChevronDown
                        className={`h-4 w-4 text-gray-500 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-border p-6 animate-fade-in">
                      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <p className="text-xs font-medium text-gray-500">Cliente</p>
                          <p className="text-sm text-white">{order.customerName}</p>
                          <p className="text-xs text-gray-400">{order.customerEmail}</p>
                          <p className="text-xs text-gray-400">{order.customerPhone}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500">Dirección</p>
                          <p className="text-sm text-white">{order.address}</p>
                          <p className="mt-1 text-xs text-gray-400">
                            Pago: {order.paymentMethod}
                          </p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="mb-2 text-xs font-medium text-gray-500">Productos</p>
                        <div className="space-y-2">
                          {order.items.map((item) => (
                            <div
                              key={item.productId}
                              className="flex items-center gap-3 rounded-xl bg-background p-3"
                            >
                              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                                <Image
                                  src={item.productImage}
                                  alt={item.productName}
                                  fill
                                  className="object-cover"
                                  sizes="40px"
                                />
                              </div>
                              <div className="flex-1">
                                <p className="text-sm text-white">{item.productName}</p>
                                <p className="text-xs text-gray-500">
                                  x{item.quantity} &middot; ${item.price.toFixed(2)} c/u
                                </p>
                              </div>
                              <p className="text-sm font-bold text-white">
                                ${(item.price * item.quantity).toFixed(2)}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mb-4 flex justify-between border-t border-border pt-3 text-sm">
                        <span className="text-gray-400">Subtotal</span>
                        <span className="text-white">${order.subtotal.toFixed(2)}</span>
                      </div>
                      <div className="mb-4 flex justify-between text-sm">
                        <span className="text-gray-400">Envío</span>
                        <span className="text-white">${order.shipping.toFixed(2)}</span>
                      </div>
                      <div className="mb-6 flex justify-between text-lg font-bold">
                        <span className="text-white">Total</span>
                        <span className="text-white">${order.total.toFixed(2)}</span>
                      </div>

                      <div>
                        <p className="mb-2 text-xs font-medium text-gray-500">
                          Cambiar estado
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {statusOptions.map((s) => (
                            <button
                              key={s.value}
                              onClick={() => updateOrderStatus(order.id, s.value)}
                              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                                order.status === s.value
                                  ? 'bg-red-500 text-white'
                                  : 'bg-background text-gray-400 hover:bg-surface-hover hover:text-white'
                              }`}
                            >
                              <s.icon className="h-3.5 w-3.5" />
                              {s.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
