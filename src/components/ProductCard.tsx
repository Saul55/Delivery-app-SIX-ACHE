'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ShoppingCart, Heart, Star, Plus, Minus } from 'lucide-react';
import { Product } from '../data/products';
import { useStore } from '../store/useStore';

export default function ProductCard({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);
  const addToCart = useStore((s) => s.addToCart);
  const favorites = useStore((s) => s.favorites);
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const cart = useStore((s) => s.cart);
  const updateCartQuantity = useStore((s) => s.updateCartQuantity);
  const isFavorite = favorites.includes(product.id);
  const cartItem = cart.find((item) => item.product.id === product.id);

  const handleAdd = () => {
    if (!product.available || product.stock <= 0) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 600);
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-red-500/30 hover:shadow-xl hover:shadow-red-500/5 ${
        !product.available ? 'opacity-60' : ''
      }`}
    >
      {product.featured && (
        <div className="absolute top-3 left-3 z-10 rounded-full bg-gradient-to-r from-red-500 to-orange-500 px-2.5 py-0.5 text-[10px] font-bold text-white uppercase">
          Destacado
        </div>
      )}

      {!product.available && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/50">
          <span className="rounded-full bg-red-500 px-4 py-1 text-sm font-bold text-white">
            Agotado
          </span>
        </div>
      )}

      <button
        onClick={() => toggleFavorite(product.id)}
        className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm transition-all hover:bg-black/60"
      >
        <Heart
          className={`h-4 w-4 transition-colors ${
            isFavorite ? 'fill-red-500 text-red-500' : 'text-white'
          }`}
        />
      </button>

      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
      </div>

      <div className="p-4">
        <div className="mb-1 flex items-center gap-1">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs text-gray-400">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <h3 className="mb-1 text-sm font-semibold text-white line-clamp-1">
          {product.name}
        </h3>
        <p className="mb-3 text-xs text-gray-500 line-clamp-2">{product.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-white">
            ${product.price.toFixed(2)}
          </span>

          {cartItem ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateCartQuantity(product.id, cartItem.quantity - 1)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-hover text-white transition-colors hover:bg-red-500"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="w-6 text-center text-sm font-bold text-white">
                {cartItem.quantity}
              </span>
              <button
                onClick={handleAdd}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-white transition-colors hover:bg-red-600"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              disabled={!product.available || product.stock <= 0}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-all ${
                added
                  ? 'scale-110 bg-green-500'
                  : 'bg-red-500 hover:bg-red-600 hover:scale-105'
              } text-white disabled:cursor-not-allowed disabled:opacity-50`}
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          )}
        </div>

        {product.stock > 0 && product.stock <= 5 && (
          <p className="mt-2 text-[10px] font-medium text-orange-400">
            Solo {product.stock} disponibles
          </p>
        )}
      </div>
    </div>
  );
}
