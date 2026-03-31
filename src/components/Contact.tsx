'use client';
import { useEffect, useRef, useState } from 'react';

const uniformTypes = [
  'Ejecutivo / Corporativo',
  'Industrial / Seguridad',
  'Médico / Salud',
  'Gastronómico',
  'Deportivo',
  'Promocional',
  'Otro',
];

export default function Contact({ onQuote }: { onQuote: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');
  const [form, setForm] = useState({
    nombre: '', correo: '', telefono: '', tipo: '', cantidad: '', mensaje: '',
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sent');
    setTimeout(() => setStatus('idle'), 5000);
    setForm({ nombre: '', correo: '', telefono: '', tipo: '', cantidad: '', mensaje: '' });
  };

  return (
    <section id="contacto" className="section-padding" style={{ background: 'var(--off-white)', position: 'relative', overflow: 'hidden' }}>
      <div className="container-wide" ref={ref}>
        <div className="fade-in" style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label">Contáctanos</div>
          <h2 className="section-title">
            ¿Listo para <span style={{ color: 'var(--primary)' }}>vestir a tu equipo</span>?
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Escríbenos y recibe una cotización sin costo dentro de 24 horas hábiles.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48, alignItems: 'start' }}>
          {/* Info column */}
          <div className="fade-in">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {[
                { icon: '📧', label: 'Email', val: 'hablemos@solucionessyc.cl', href: 'mailto:hablemos@solucionessyc.cl' },
                { icon: '📱', label: 'WhatsApp', val: '+56 9 3073 0878', href: 'https://wa.me/56930730878?text=Hola%2C%20quisiera%20informaci%C3%B3n%20sobre%20uniformes%20corporativos' },
                { icon: '📍', label: 'Cobertura', val: 'Despacho a todo Chile', href: null },
              ].map(c => (
                <div key={c.label} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      background: 'linear-gradient(135deg, var(--navy), var(--navy-mid))',
                      borderRadius: 12,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                      flexShrink: 0,
                    }}
                  >
                    {c.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: '#6b7a8d', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 2 }}>{c.label}</div>
                    {c.href ? (
                      <a href={c.href} style={{ color: 'var(--navy)', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none' }}>{c.val}</a>
                    ) : (
                      <div style={{ color: 'var(--navy)', fontWeight: 700, fontSize: '0.95rem' }}>{c.val}</div>
                    )}
                  </div>
                </div>
              ))}

              {/* Social Links */}
              <div style={{ paddingTop: 8 }}>
                <div style={{ fontSize: '0.78rem', color: '#6b7a8d', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14 }}>Síguenos</div>
                <div style={{ display: 'flex', gap: 12 }}>
                  {[
                    { label: 'Instagram', icon: '📸', href: 'https://instagram.com' },
                    { label: 'LinkedIn', icon: '💼', href: 'https://linkedin.com' },
                  ].map(s => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '10px 18px',
                        background: '#fff',
                        border: '1px solid #d1d9e0',
                        borderRadius: 10,
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        color: 'var(--navy)',
                        textDecoration: 'none',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLAnchorElement).style.background = 'var(--navy)';
                        (e.currentTarget as HTMLAnchorElement).style.color = '#fff';
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLAnchorElement).style.background = '#fff';
                        (e.currentTarget as HTMLAnchorElement).style.color = 'var(--navy)';
                      }}
                    >
                      {s.icon} {s.label}
                    </a>
                  ))}
                </div>
              </div>

              <button className="btn-primary" onClick={onQuote} style={{ marginTop: 12, width: 'fit-content' }}>
                ✉ Cotiza con nosotros
              </button>
            </div>
          </div>

          {/* Form column */}
          <div className="fade-in">
            <div
              style={{
                background: '#fff',
                borderRadius: 20,
                padding: '40px 36px',
                boxShadow: '0 8px 40px rgba(31,48,94,0.1)',
                border: '1px solid #d1d9e0',
              }}
            >
              {status === 'sent' ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div style={{ fontSize: '3rem', marginBottom: 16 }}>✅</div>
                  <h3 style={{ color: 'var(--navy)', fontWeight: 800, fontSize: '1.3rem', marginBottom: 8 }}>
                    ¡Mensaje enviado!
                  </h3>
                  <p style={{ color: '#6b7a8d' }}>Te contactaremos en las próximas 24 horas.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ fontWeight: 800, fontSize: '1.15rem', color: 'var(--navy)', marginBottom: 24 }}>
                    Formulario de Contacto
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
                    <div className="form-group">
                      <label>Nombre / Empresa *</label>
                      <input className="form-control" name="nombre" value={form.nombre} onChange={handleChange} placeholder="Tu empresa" required />
                    </div>
                    <div className="form-group">
                      <label>Correo electrónico *</label>
                      <input className="form-control" type="email" name="correo" value={form.correo} onChange={handleChange} placeholder="correo@empresa.cl" required />
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
                    <div className="form-group">
                      <label>Teléfono</label>
                      <input className="form-control" name="telefono" value={form.telefono} onChange={handleChange} placeholder="+56 9 XXXX XXXX" />
                    </div>
                    <div className="form-group">
                      <label>Cantidad estimada</label>
                      <input className="form-control" name="cantidad" value={form.cantidad} onChange={handleChange} placeholder="Ej: 50 unidades" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Tipo de uniforme *</label>
                    <select className="form-control" name="tipo" value={form.tipo} onChange={handleChange} required>
                      <option value="">Selecciona una categoría</option>
                      {uniformTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Mensaje adicional</label>
                    <textarea
                      className="form-control"
                      name="mensaje"
                      value={form.mensaje}
                      onChange={handleChange}
                      placeholder="Cuéntanos más detalles sobre tu proyecto..."
                      rows={3}
                      style={{ resize: 'vertical' }}
                    />
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}>
                    Enviar mensaje →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
