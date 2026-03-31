export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: '#060e1c',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '48px 0 28px',
      }}
    >
      <div
        className="container-wide"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 40,
          marginBottom: 40,
        }}
      >
        {/* Brand */}
        <div>
          <a href="#inicio" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', marginBottom: 16 }}>
            <img src="/logo_footer.png" alt="Soluciones SYC" style={{ width: 180, objectFit: 'contain' }} />
          </a>
          <p style={{ color: '#fff', fontSize: '0.85rem', lineHeight: 1.6 }}>
            Líderes en uniformes corporativos e industriales en Chile. Calidad, identidad y compromiso en cada prenda.
          </p>
        </div>

        {/* Links */}
        <div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.85rem', marginBottom: 16, letterSpacing: 1 }}>NAVEGACIÓN</div>
          {['Inicio', 'Quiénes Somos', 'Servicios', 'Productos', 'Galería', 'Contacto'].map(item => (
            <a
              key={item}
              href={`#${item === 'Inicio' ? 'inicio' : item === 'Quiénes Somos' ? 'nosotros' : item.toLowerCase()}`}
              style={{
                display: 'block',
                color: '#fff',
                textDecoration: 'none',
                fontSize: '0.875rem',
                marginBottom: 8,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.7')}
              onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Services */}
        <div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.85rem', marginBottom: 16, letterSpacing: 1 }}>SERVICIOS</div>
          {['Diseño Personalizado', 'Uniformes Certificados', 'Bordado & Estampado', 'Asesoría Técnica', 'Despacho Nacional'].map(s => (
            <div key={s} style={{ color: '#fff', fontSize: '0.875rem', marginBottom: 8 }}>
              {s}
            </div>
          ))}
        </div>

        {/* Contact info */}
        <div>
          <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.85rem', marginBottom: 16, letterSpacing: 1 }}>CONTACTO</div>
          <div style={{ color: '#fff', fontSize: '0.875rem', marginBottom: 10, lineHeight: 1.5 }}>
            📧{' '}
            <a href="mailto:hablemos@solucionessyc.cl" style={{ color: '#fff', textDecoration: 'none' }}>
              hablemos@solucionessyc.cl
            </a>
          </div>
          <div style={{ color: '#fff', fontSize: '0.875rem', marginBottom: 10 }}>
            📱 +56 9 3073 0878
          </div>
          <div style={{ color: '#fff', fontSize: '0.875rem', marginBottom: 20 }}>
            🌍 Cobertura en todo Chile
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {[
              { label: 'Instagram', href: 'https://instagram.com' },
              { label: 'LinkedIn', href: 'https://linkedin.com' },
            ].map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: '6px 14px',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: 6,
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--primary)';
                  (e.currentTarget as HTMLAnchorElement).style.color = '#fff';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.15)';
                  (e.currentTarget as HTMLAnchorElement).style.color = '#fff';
                }}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
        className="container-wide"
      >
        <p style={{ color: '#fff', fontSize: '0.8rem' }}>
          © {year} Soluciones SYC. Todos los derechos reservados.
        </p>
        <p style={{ color: '#fff', fontSize: '0.8rem' }}>
          Diseño & Confianza — Chile 🇨🇱
        </p>
      </div>
    </footer>
  );
}
