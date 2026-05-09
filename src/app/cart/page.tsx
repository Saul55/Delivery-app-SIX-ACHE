'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../../store/useStore';

export default function CartPage() {
  const cart = useStore((s) => s.cart);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const updateCartQuantity = useStore((s) => s.updateCartQuantity);
  const getCartTotal = useStore((s) => s.getCartTotal);
  const clearCart = useStore((s) => s.clearCart);

  const subtotal = getCartTotal();
  const shipping = subtotal > 0 ? (subtotal >= 200 ? 0 : 35) : 0;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 animate-fade-in">
        <ShoppingBag className="mb-4 h-16 w-16 text-gray-600" />
        <h2 className="mb-2 text-xl font-bold text-white">Tu carrito está vacío</h2>
        <p className="mb-6 text-sm text-gray-500">Agrega productos para comenzar</p>
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 rounded-2xl bg-red-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-red-600"
        >
          Ver Catálogo <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in px-4 py-6 md:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Carrito</h1>
            <p className="mt-1 text-sm text-gray-500">
              {cart.length} producto{cart.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={clearCart}
            className="rounded-xl bg-surface px-4 py-2 text-xs font-medium text-gray-400 transition-all hover:bg-red-500/10 hover:text-red-400"
          >
            Vaciar carrito
          </button>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Items */}
          <div className="flex-1 space-y-3">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-all hover:border-red-500/20"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-white truncate">
                    {item.product.name}
                  </h3>
                  <p className="text-xs text-gray-500">${item.product.price.toFixed(2)} c/u</p>
                  <p className="mt-1 text-sm font-bold text-white">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      updateCartQuantity(item.product.id, item.quantity - 1)
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-hover text-white transition-colors hover:bg-red-500"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-white">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateCartQuantity(item.product.id, item.quantity + 1)
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-hover text-white transition-colors hover:bg-red-500"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-red-500/10 hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="w-full lg:w-80">
            <div className="sticky top-20 rounded-2xl border border-border bg-surface p-6">
              <h3 className="mb-4 text-lg font-bold text-white">Resumen</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Envío</span>
                  <span className={shipping === 0 ? 'text-green-400' : 'text-white'}>
                    {shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {subtotal < 200 && subtotal > 0 && (
                  <p className="text-xs text-orange-400">
                    Agrega ${(200 - subtotal).toFixed(2)} más para envío gratis
                  </p>
                )}
                <div className="border-t border-border pt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-white">Total</span>
                    <span className="text-white">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-500/25 transition-all hover:shadow-red-500/40 hover:brightness-110"
              >
                Proceder al pago
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
