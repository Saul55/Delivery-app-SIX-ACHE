'use client';

import { usePathname } from 'next/navigation';
import { MessageCircle, MapPin, Navigation } from 'lucide-react';

export default function FloatingButtons() {
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) return null;

  return (
    <div className="fixed right-4 bottom-20 z-40 flex flex-col gap-3 md:bottom-6">
      {/* WhatsApp */}
      <a
        href="https://wa.me/message/W3YOCIFU2ASZO1"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-green-500/30 transition-all hover:scale-110 hover:shadow-green-500/50 animate-float"
        title="WhatsApp"
      >
        <MessageCircle className="h-7 w-7 text-white" />
        <span className="absolute right-16 hidden whitespace-nowrap rounded-lg bg-surface px-3 py-1.5 text-xs text-white shadow-lg group-hover:block">
          Escríbenos por WhatsApp
        </span>
      </a>

      {/* Google Maps */}
      <a
        href="https://maps.app.goo.gl/24FQPX4X5RR2J6fUA"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg transition-all hover:scale-110"
        title="Google Maps"
      >
        <MapPin className="h-6 w-6 text-red-500" />
        <span className="absolute right-14 hidden whitespace-nowrap rounded-lg bg-surface px-3 py-1.5 text-xs text-white shadow-lg group-hover:block">
          Ver en Google Maps
        </span>
      </a>

      {/* Apple Maps */}
      <a
        href="https://maps.apple.com/?ll=25.6866,-100.3161&q=Tienda"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-gray-800 shadow-lg transition-all hover:scale-110"
        title="Apple Maps"
      >
        <Navigation className="h-5 w-5 text-white" />
        <span className="absolute right-14 hidden whitespace-nowrap rounded-lg bg-surface px-3 py-1.5 text-xs text-white shadow-lg group-hover:block">
          Ver en Apple Maps
        </span>
      </a>
    </div>
  );
}
