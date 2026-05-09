'use client';

import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setFadeOut(true);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 4;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0a] transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="animate-float mb-8">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-red-500/20 blur-xl" />
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-orange-500 shadow-2xl">
            <ShoppingBag className="h-12 w-12 text-white" />
          </div>
        </div>
      </div>

      <h1 className="mb-2 text-3xl font-bold text-white">DeliveryApp</h1>
      <p className="mb-8 text-sm text-gray-400">Tu tienda favorita a domicilio</p>

      <div className="h-1 w-48 overflow-hidden rounded-full bg-gray-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-red-500 to-orange-500 transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-3 text-xs text-gray-500">Cargando...</p>
    </div>
  );
}
