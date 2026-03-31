'use client';
import { useState, useEffect } from 'react';

const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Quiénes Somos', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Productos', href: '#productos' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar({ onQuote }: { onQuote: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9997,
        transition: 'all 0.3s ease',
        ...(scrolled
          ? {}
          : { background: 'transparent', backdropFilter: 'none', borderBottom: 'none' }),
      }}
      className={scrolled ? 'glass' : ''}
    >
      <div className="container-wide" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <a
          href="#inicio"
          onClick={e => { e.preventDefault(); handleNav('#inicio'); }}
          style={{
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            background: '#fff',
            padding: '4px 8px',
            borderRadius: '10px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
          }}
        >
          <img src="/logo.png" alt="Soluciones SYC" style={{ width: 165, objectFit: 'contain', display: 'block' }} />
        </a>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="desktop-nav">
          {navItems.map(item => (
            <a
              key={item.href}
              href={item.href}
              onClick={e => { e.preventDefault(); handleNav(item.href); }}
              style={{
                color: 'rgba(255,255,255,0.85)',
                textDecoration: 'none',
                fontSize: '0.875rem',
                fontWeight: 600,
                letterSpacing: '0.3px',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.85)')}
            >
              {item.label}
            </a>
          ))}
          <button className="btn-primary" onClick={onQuote} style={{ padding: '10px 22px', fontSize: '0.82rem' }}>
            Cotiza Aquí
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}
          className="mobile-menu-btn"
          aria-label="Menú"
        >
          <div style={{ width: 24, height: 2, background: '#fff', marginBottom: 5, transition: 'all 0.3s', transform: mobileOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
          <div style={{ width: 24, height: 2, background: '#fff', marginBottom: 5, opacity: mobileOpen ? 0 : 1, transition: 'all 0.3s' }} />
          <div style={{ width: 24, height: 2, background: '#fff', transition: 'all 0.3s', transform: mobileOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{ background: 'rgba(10,22,40,0.98)', padding: '16px 24px 24px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {navItems.map(item => (
            <a
              key={item.href}
              href={item.href}
              onClick={e => { e.preventDefault(); handleNav(item.href); }}
              style={{ color: '#fff', textDecoration: 'none', fontSize: '1rem', fontWeight: 600, padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
            >
              {item.label}
            </a>
          ))}
          <button className="btn-primary" onClick={() => { setMobileOpen(false); onQuote(); }} style={{ marginTop: 16, width: '100%', justifyContent: 'center' }}>
            Cotiza Aquí
          </button>
        </div>
      )}

      {/* Animated Light Beam (Swoosh Border) */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', overflow: 'hidden', zIndex: 9999 }}>
        <div className="light-beam" />
      </div>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }

        .light-beam {
          width: 300px;
          height: 100%;
          background: linear-gradient(90deg, transparent, var(--primary), var(--navy-light), transparent);
          box-shadow: 0 0 10px rgba(126,186,69,0.8), 0 0 5px rgba(37,107,158,0.8);
          animation: scanbeam 4.5s ease-in-out infinite;
        }

        @keyframes scanbeam {
          0% { transform: translateX(-300px); }
          100% { transform: translateX(100vw); }
        }
      `}</style>
    </nav>
  );
}
