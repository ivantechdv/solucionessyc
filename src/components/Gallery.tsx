'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const galleryItems = [
  { img: '/p-ejecutivos.png', label: 'Uniformes Ejecutivos', cols: 1, rows: 2 },
  { img: '/p-industrial.png', label: 'Seg. Industrial', cols: 1, rows: 1 },
  { img: '/p-promo.png', label: 'Promocionales', cols: 1, rows: 1 },
  { img: '/hero.png', label: 'Equipo Corporativo', cols: 2, rows: 1 },
];

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setLightbox(null);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <section
      id="galeria"
      className="section-padding"
      style={{ background: 'linear-gradient(180deg, var(--navy) 0%, var(--navy-mid) 100%)' }}
    >
      <div className="container-wide" ref={ref}>
        <div className="fade-in" style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label">Proyectos Reales</div>
          <h2 className="section-title white">Nuestra Galería</h2>
          <p className="section-subtitle white" style={{ margin: '0 auto' }}>
            Casos de éxito que hablan por sí solos. Haz clic en cada imagen para verla en detalle.
          </p>
        </div>

        <div
          className="fade-in grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]"
        >
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className={`gallery-item relative cursor-zoom-in rounded-3xl overflow-hidden group
                ${item.cols > 1 ? 'lg:col-span-2' : ''}
                ${item.rows > 1 ? 'lg:row-span-2' : ''}
              `}
              onClick={() => setLightbox(item.img)}
            >
              <Image 
                src={item.img} 
                alt={item.label} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/80 to-transparent flex items-end p-6 opacity-0 hover:opacity-100 transition-opacity duration-300"
              >
                <span className="text-white font-bold text-sm tracking-wide">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/95 z-[9999] flex items-center justify-center p-6 cursor-zoom-out animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-5xl w-full aspect-video">
            <Image src={lightbox} alt="Galería" fill className="object-contain rounded-2xl" />
          </div>
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-8 right-8 text-white text-4xl hover:text-[var(--primary)] transition-colors"
          >
            ×
          </button>
        </div>
      )}
    </section>
  );
}
