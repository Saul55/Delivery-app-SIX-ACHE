'use client';

import Link from 'next/link';
import { ArrowRight, Truck, Shield, Clock, Star, ShoppingBag } from 'lucide-react';
import { useStore } from '../store/useStore';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const products = useStore((s) => s.products);
  const featured = products.filter((p) => p.featured && p.available).slice(0, 4);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0a0a0a] via-[#1a0a0a] to-[#0a0a0a] px-4 py-16 md:px-6 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(239,68,68,0.08),transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center md:flex-row md:text-left">
            <div className="flex-1">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/5 px-4 py-1.5 text-xs font-medium text-red-400">
                <Truck className="h-3.5 w-3.5" />
                Envío rápido a tu puerta
              </div>
              <h1 className="mb-4 text-4xl font-extrabold leading-tight text-white md:text-6xl">
                Tu tienda favorita{' '}
                <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                  a domicilio
                </span>
              </h1>
              <p className="mb-8 max-w-lg text-base text-gray-400 md:text-lg">
                Pide tus productos favoritos y recíbelos en la puerta de tu casa.
                Rápido, fácil y seguro.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/catalog"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-500/25 transition-all hover:shadow-red-500/40 hover:brightness-110"
                >
                  Ver Catálogo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="https://wa.me/message/W3YOCIFU2ASZO1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-surface px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-surface-hover"
                >
                  Contáctanos
                </a>
              </div>
            </div>
            <div className="mt-12 flex-1 md:mt-0">
              <div className="relative mx-auto h-64 w-64 md:h-80 md:w-80">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-red-500/20 to-orange-500/20 blur-3xl" />
                <div className="relative flex h-full w-full items-center justify-center rounded-full border border-border bg-surface">
                  <ShoppingBag className="h-24 w-24 text-red-500/60 md:h-32 md:w-32" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-border bg-surface/50 px-4 py-12 md:px-6">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            { icon: Truck, title: 'Envío Rápido', desc: 'Recibe tu pedido en minutos' },
            { icon: Shield, title: 'Pago Seguro', desc: 'Múltiples métodos de pago' },
            { icon: Clock, title: 'Siempre Abierto', desc: 'Disponible cuando lo necesites' },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-6 transition-all hover:border-red-500/20"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10">
                <Icon className="h-6 w-6 text-red-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">{title}</h3>
                <p className="text-xs text-gray-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-4 py-12 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Productos Destacados</h2>
              <p className="mt-1 text-sm text-gray-500">Los favoritos de nuestros clientes</p>
            </div>
            <Link
              href="/catalog"
              className="flex items-center gap-1 text-sm font-medium text-red-400 transition-colors hover:text-red-300"
            >
              Ver todos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {featured.map((product, i) => (
              <div key={product.id} className="animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-border bg-surface/30 px-4 py-12 md:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-white">
            Lo que dicen nuestros clientes
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { name: 'María G.', text: 'Excelente servicio, los productos llegan frescos y rápido.', rating: 5 },
              { name: 'Carlos R.', text: 'Muy fácil de usar y los precios son muy buenos.', rating: 5 },
              { name: 'Ana P.', text: 'La mejor app de delivery de la zona. Totalmente recomendada.', rating: 4 },
            ].map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="mb-4 text-sm text-gray-400">&ldquo;{t.text}&rdquo;</p>
                <p className="text-xs font-semibold text-white">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-white">
            ¿Listo para ordenar?
          </h2>
          <p className="mb-8 text-gray-400">
            Explora nuestro catálogo completo y recibe tus productos a domicilio
          </p>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 px-10 py-4 text-sm font-semibold text-white shadow-lg shadow-red-500/25 transition-all hover:shadow-red-500/40 hover:brightness-110"
          >
            Explorar Catálogo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
