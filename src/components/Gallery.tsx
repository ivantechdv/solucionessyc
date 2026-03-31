'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const galleryItems = [
  { img: '/p-ejecutivos.png', label: 'Uniformes Ejecutivos', cols: 1, rows: 2 },
  { img: '/p-industrial.png', label: 'Seg. Industrial', cols: 1, rows: 1 },
  { img: '/p-medico.png', label: 'Sector Salud', cols: 1, rows: 1 },
  { img: '/p-gastro.png', label: 'Gastronomía', cols: 1, rows: 1 },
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
          className="fade-in"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridAutoRows: '220px',
            gap: 16,
          }}
        >
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className="gallery-item"
              style={{
                gridColumn: `span ${item.cols}`,
                gridRow: `span ${item.rows}`,
                position: 'relative',
                cursor: 'zoom-in',
              }}
              onClick={() => setLightbox(item.img)}
            >
              <Image src={item.img} alt={item.label} fill style={{ objectFit: 'cover' }} />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(10,22,40,0.7) 0%, transparent 60%)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: '16px',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.opacity = '1')}
                onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.opacity = '0')}
              >
                <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem' }}>{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.92)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'zoom-out',
            padding: 24,
          }}
          onClick={() => setLightbox(null)}
        >
          <div style={{ position: 'relative', maxWidth: 900, width: '100%', aspectRatio: '16/9' }}>
            <Image src={lightbox} alt="Galería" fill style={{ objectFit: 'contain', borderRadius: 12 }} />
          </div>
          <button
            onClick={() => setLightbox(null)}
            style={{
              position: 'absolute',
              top: 24,
              right: 32,
              background: 'none',
              border: 'none',
              color: '#fff',
              fontSize: '2rem',
              cursor: 'pointer',
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .gallery-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
