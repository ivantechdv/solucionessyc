'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // Simulate initial load or wait for windo.onload
    const timer = setTimeout(() => {
      setLoading(false);
      // Remove from DOM after transition
      setTimeout(() => setShouldRender(false), 600);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (!shouldRender) return null;

  return (
    <div 
      className="preloader-container" 
      style={{ 
        opacity: loading ? 1 : 0, 
        visibility: loading ? 'visible' : 'hidden' 
      }}
    >
      <div className="flex flex-col items-center">
        <div className="preloader-logo relative w-32 h-32 mb-4">
          <Image
            src="/logo.png"
            alt="Soluciones SYC Logo"
            fill
            className="object-contain"
          />
        </div>
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden relative">
          <div 
            className="absolute inset-y-0 left-0 bg-[var(--primary)] transition-all duration-1000 ease-out"
            style={{ width: loading ? '70%' : '100%' }}
          />
        </div>
        <p className="text-white/40 text-[10px] uppercase letter-spacing-2 mt-4 font-bold tracking-[3px]">
          Cargando Experiencia Premium
        </p>
      </div>
    </div>
  );
}
