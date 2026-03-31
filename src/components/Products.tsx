'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

const products = [
  { img: '/p-ejecutivos.png', label: 'Ejecutivos', tag: 'Corporativo', desc: 'Elegancia y profesionalismo para tu equipo directivo.' },
  { img: '/p-industrial.png', label: 'Industriales / Seguridad', tag: 'Industrial', desc: 'Resistentes y certificados para ambientes de alto riesgo.' },
  { img: '/p-medico.png', label: 'Médicos', tag: 'Salud', desc: 'Comodidad e higiene para el sector salud.' },
  { img: '/p-gastro.png', label: 'Gastronómicos', tag: 'Gastronomía', desc: 'Estilo y practicidad para chefs y personal de servicio.' },
  { img: '/p-promo.png', label: 'Promocionales', tag: 'Marketing', desc: 'Refuerza tu marca en ferias, eventos y lanzamientos.' },
];

export default function Products() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="productos" className="section-padding" style={{ background: 'var(--off-white)' }}>
      <div className="container-wide" ref={ref}>
        <div className="fade-in" style={{ textAlign: 'center', marginBottom: 64 }}>

          <h2 className="section-title">Nuestros Productos</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Uniforme para cada industria, diseñado con precisión y acabado de calidad superior.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 24,
          }}
        >
          {products.map((p, i) => (
            <div
              key={p.label}
              className="product-card fade-in"
              style={{ height: 340, transitionDelay: `${i * 0.08}s` }}
            >
              <Image src={p.img} alt={p.label} fill style={{ objectFit: 'cover' }} />
              <div className="overlay">
                <span
                  style={{
                    display: 'inline-block',
                    padding: '6px 14px',
                    background: 'var(--primary)',
                    color: '#fff',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    borderRadius: 24,
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    marginBottom: 10,
                    alignSelf: 'flex-start',
                    boxShadow: '0 4px 12px rgba(126, 186, 69, 0.3)',
                  }}
                >
                  {p.tag}
                </span>
                <h3 style={{ color: '#fff', fontWeight: 800, fontSize: '1.15rem', marginBottom: 6 }}>{p.label}</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', lineHeight: 1.5 }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
