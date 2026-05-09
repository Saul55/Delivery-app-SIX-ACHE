'use client';

import { useState, useId, useRef } from 'react';
import Image from 'next/image';
import {
  CreditCard,
  Banknote,
  Building2,
  Wallet,
  CheckCircle,
  ArrowLeft,
  MapPin,
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Order } from '../../data/products';
import Link from 'next/link';

const paymentMethods = [
  { id: 'cash', label: 'Contra entrega', icon: Banknote },
  { id: 'transfer', label: 'Transferencia', icon: Building2 },
  { id: 'card', label: 'Tarjeta', icon: CreditCard },
  { id: 'paypal', label: 'PayPal', icon: Wallet },
];

export default function CheckoutPage() {
  const reactId = useId();
  const orderCounter = useRef(0);
  const cart = useStore((s) => s.cart);
  const getCartTotal = useStore((s) => s.getCartTotal);
  const clearCart = useStore((s) => s.clearCart);
  const addOrder = useStore((s) => s.addOrder);
  const user = useStore((s) => s.user);

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState('');

  const subtotal = getCartTotal();
  const shipping = subtotal >= 200 ? 0 : 35;
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    orderCounter.current += 1;
    const newOrderId = `ORD-${reactId}-${orderCounter.current}`;
    const order: Order = {
      id: newOrderId,
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      items: cart.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        productImage: item.product.image,
        price: item.product.price,
        quantity: item.quantity,
      })),
      subtotal,
      shipping,
      total,
      status: 'pending',
      paymentMethod,
      address,
      createdAt: new Date().toISOString(),
    };

    addOrder(order);
    clearCart();
    setOrderId(newOrderId);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 animate-fade-in">
        <div className="animate-pulse-glow mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10">
          <CheckCircle className="h-10 w-10 text-green-400" />
        </div>
        <h2 className="mb-2 text-2xl font-bold text-white">
          ¡Pedido Enviado!
        </h2>
        <p className="mb-2 text-sm text-gray-400">
          Tu pedido ha sido recibido correctamente
        </p>
        <p className="mb-6 rounded-xl bg-surface px-4 py-2 text-xs font-mono text-gray-400">
          ID: {orderId}
        </p>
        <div className="flex gap-3">
          <Link
            href="/order-history"
            className="rounded-2xl bg-red-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-red-600"
          >
            Ver mis pedidos
          </Link>
          <Link
            href="/catalog"
            className="rounded-2xl border border-border bg-surface px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-surface-hover"
          >
            Seguir comprando
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 animate-fade-in">
        <h2 className="mb-2 text-xl font-bold text-white">No hay productos</h2>
        <p className="mb-6 text-sm text-gray-500">Agrega productos al carrito primero</p>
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
      <div className="mx-auto max-w-4xl">
        <Link
          href="/cart"
          className="mb-6 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Volver al carrito
        </Link>

        <h1 className="mb-8 text-3xl font-bold text-white">Checkout</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6 lg:flex-row">
          {/* Form */}
          <div className="flex-1 space-y-6">
            {/* Contact Info */}
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="mb-4 text-lg font-bold text-white">
                Información de contacto
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-400">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none transition-colors focus:border-red-500/50"
                    placeholder="Tu nombre"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-400">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none transition-colors focus:border-red-500/50"
                      placeholder="correo@ejemplo.com"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-400">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none transition-colors focus:border-red-500/50"
                      placeholder="+52 123 456 7890"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
                <MapPin className="h-5 w-5 text-red-400" />
                Dirección de entrega
              </h3>
              <textarea
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={3}
                className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-white outline-none transition-colors focus:border-red-500/50"
                placeholder="Calle, número, colonia, ciudad..."
              />
            </div>

            {/* Payment */}
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="mb-4 text-lg font-bold text-white">
                Método de pago
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {paymentMethods.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPaymentMethod(id)}
                    className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                      paymentMethod === id
                        ? 'border-red-500 bg-red-500/5 text-white'
                        : 'border-border bg-background text-gray-400 hover:border-gray-600'
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="text-sm font-medium">{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="w-full lg:w-80">
            <div className="sticky top-20 rounded-2xl border border-border bg-surface p-6">
              <h3 className="mb-4 text-lg font-bold text-white">Tu Pedido</h3>
              <div className="mb-4 max-h-48 space-y-3 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-white truncate">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-gray-500">x{item.quantity}</p>
                    </div>
                    <p className="text-xs font-bold text-white">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="space-y-2 border-t border-border pt-4 text-sm">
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
                <div className="flex justify-between border-t border-border pt-2 text-lg font-bold">
                  <span className="text-white">Total</span>
                  <span className="text-white">${total.toFixed(2)}</span>
                </div>
              </div>
              <button
                type="submit"
                className="mt-6 w-full rounded-2xl bg-gradient-to-r from-red-500 to-red-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-500/25 transition-all hover:shadow-red-500/40 hover:brightness-110"
              >
                Confirmar Pedido
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
