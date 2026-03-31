'use client';
import { useEffect, useState, useCallback } from 'react';
import Image from 'next/image';

const slides = [
  {
    image: '/hero-1.png',
    title: 'Soluciones SYC: Seguridad y Confianza',
    subtitle: 'Diseñamos y fabricamos uniformes que transmiten identidad, profesionalismo y compromiso. Soluciones integrales para equipos en todo Chile.',
    label: '✓ Líderes en Chile',
  },
  {
    image: '/hero-2.png',
    title: 'Protección Industrial Premium',
    subtitle: 'Nuestros uniformes técnicos y de seguridad están diseñados para resistir las condiciones más exigentes, garantizando comodidad y durabilidad.',
    label: '⚡ Alta Visibilidad',
  },
  {
    image: '/hero-3.png',
    title: 'Calidad en cada Costura',
    subtitle: 'Utilizamos textiles de primera calidad y tecnología de punta para crear prendas que refuerzan la imagen de tu empresa con elegancia.',
    label: '🛡️ Calidad Garantizada',
  },
];

export default function Hero({ onQuote }: { onQuote: () => void }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setIsAnimating(false);
    }, 400); // Wait for fade out if implementing manual buttons
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#091020]"
    >
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div className="absolute inset-0 animate-kenburns">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </div>
          {/* Enhanced Overlay */}
          <div className="absolute inset-0 slide-overlay z-10" />
        </div>
      ))}

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20 z-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="container-wide relative z-30">
        <div className="max-w-[800px]">
          {/* Content with animation key to restart on slide change */}
          <div key={currentSlide} className="animate-fade-slide-up">
            <div 
              className="section-label" 
              style={{ 
                background: 'var(--primary)', 
                marginBottom: 24,
                display: 'inline-flex',
                boxShadow: '0 8px 16px rgba(126, 186, 69, 0.3)'
              }}
            >
              {slides[currentSlide].label}
            </div>

            <h1
              className="text-white font-black leading-[1.1]"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4.2rem)',
                marginBottom: 28,
                letterSpacing: '-2px',
              }}
            >
              {slides[currentSlide].title}
            </h1>

            <p
              className="text-white/80 leading-relaxed max-w-[650px]"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.25rem)',
                marginBottom: 44,
              }}
            >
              {slides[currentSlide].subtitle}
            </p>

            <div className="flex flex-wrap gap-4">
              <button 
                className="btn-primary" 
                onClick={onQuote}
                style={{ padding: '16px 40px', fontSize: '1.05rem' }}
              >
                ✉ Cotiza aquí ahora
              </button>
              <button 
                className="btn-secondary" 
                onClick={() => scrollTo('#servicios')}
                style={{ 
                  padding: '16px 40px', 
                  fontSize: '1.05rem', 
                  backdropFilter: 'blur(8px)',
                  background: 'rgba(255,255,255,0.05)'
                }}
              >
                Ver servicios
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-4 z-40">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide 
                ? 'w-12 h-2.5 bg-white' 
                : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Ir al slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar for the current slide interval */}
      <div className="absolute bottom-0 left-0 h-1 bg-white/10 w-full z-40">
        <div 
          key={currentSlide}
          className="h-full bg-white/50 origin-left"
          style={{ 
            animation: 'progress-bar 6s linear forwards'
          }}
        />
      </div>

      <style jsx>{`
        @keyframes progress-bar {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
}
