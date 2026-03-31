'use client';
import { useEffect, useState } from 'react';

export default function CatalogBanner({ onQuote }: { onQuote: () => void }) {
  return (
    <section className="relative h-[450px] md:h-[550px] overflow-hidden flex items-center justify-center">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ 
          backgroundImage: 'url("/catalog-bg.png")',
          transform: 'scale(1.1)' 
        }}
      />
      
      {/* Premium Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#091020]/95 via-[#091020]/80 to-transparent z-10" />
      
      <div className="container-wide relative z-20">
        <div className="max-w-2xl reveal">
          <div className="section-label bg-[var(--primary)] text-white border-none mb-6">Colección 2026</div>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-[1.1] mb-6">
            Descarga nuestro<br />
            <span className="text-[var(--primary-light)]">Catálogo 2026</span>
          </h2>
          <p className="text-white/70 text-lg md:text-xl mb-10 leading-relaxed">
            Explora nuestra línea completa de soluciones textiles industriales, médicas y ejecutivas diseñadas para elevar la identidad de tu equipo en este nuevo ciclo.
          </p>
          
          <div className="flex flex-wrap gap-5">
            <button 
              className="btn-primary" 
              onClick={onQuote}
              style={{ padding: '18px 44px', fontSize: '1.1rem' }}
            >
              ✉ Cotizar ahora
            </button>
            <button 
              className="btn-secondary"
              style={{ 
                padding: '18px 44px', 
                fontSize: '1.1rem',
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
