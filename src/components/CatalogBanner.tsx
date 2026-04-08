'use client';
import { useEffect, useState } from 'react';

export default function CatalogBanner({ onQuote }: { onQuote: () => void }) {
  return (
    <section className="relative min-h-[500px] md:h-[550px] overflow-hidden flex items-center justify-center py-20 md:py-0">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ 
          backgroundImage: 'url("/catalog-bg.png")',
          transform: 'scale(1.1)' 
        }}
      />
      
      {/* Premium Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#091020]/98 via-[#091020]/85 to-transparent z-10" />
      
      <div className="container-wide relative z-20">
        <div className="max-w-2xl reveal">
          <div className="section-label bg-[var(--primary)] text-white border-none mb-6">Colección 2026</div>
          <h2 className="text-3xl md:text-6xl font-black text-white leading-[1.2] md:leading-[1.1] mb-6">
            Descarga nuestro<br />
            <span className="text-[var(--primary-light)]">Catálogo 2026</span>
          </h2>
          <p className="text-white/70 text-base md:text-xl mb-10 leading-relaxed">
            Explora nuestra línea completa de soluciones textiles industriales, médicas y ejecutivas diseñadas para elevar la identidad de tu equipo en este nuevo ciclo.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
            <button 
              className="btn-primary w-full sm:w-auto" 
              onClick={onQuote}
              style={{ padding: '16px 32px', fontSize: '1rem' }}
            >
              ✉ Cotizar ahora
            </button>
            <button 
              className="btn-secondary w-full sm:w-auto"
              style={{ 
                padding: '16px 32px', 
                fontSize: '1rem',
                backdropFilter: 'blur(10px)',
                background: 'rgba(255,255,255,0.05)',
                borderColor: 'rgba(255,255,255,0.2)'
              }}
            >
              📥 Descargar Catálogo PDF
            </button>
          </div>
        </div>
      </div>

      {/* Decorative vertical line */}
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[var(--primary)]/10 to-transparent hidden lg:block" />
    </section>
  );
}
