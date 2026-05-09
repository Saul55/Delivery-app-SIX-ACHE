'use client';

import { useSyncExternalStore, useCallback } from 'react';
import SplashScreen from './SplashScreen';
import Navbar from './Navbar';
import FloatingButtons from './FloatingButtons';
import { useStore } from '../store/useStore';

const emptySubscribe = () => () => {};

export default function AppShell({ children }: { children: React.ReactNode }) {
  const showSplash = useStore((s) => s.showSplash);
  const setShowSplash = useStore((s) => s.setShowSplash);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, [setShowSplash]);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-red-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <Navbar />
      <main className="min-h-screen pt-0 pb-20 md:pt-16 md:pb-0">
        {children}
      </main>
      <FloatingButtons />
    </>
  );
}
