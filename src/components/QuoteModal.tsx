'use client';
import { useState } from 'react';

const uniformTypes = [
  'Ejecutivo / Corporativo',
  'Industrial / Seguridad',
  'Médico / Salud',
  'Gastronómico',
  'Deportivo',
  'Promocional',
  'Otro',
];

export default function QuoteModal({ onClose }: { onClose: () => void }) {
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');
  const [form, setForm] = useState({
    nombre: '', correo: '', telefono: '', tipo: '', cantidad: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sent');
  };

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>
              Cotización Gratuita
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--navy)', lineHeight: 1.2 }}>
              Cotiza con Soluciones SYC
            </h2>
            <p style={{ color: '#6b7a8d', fontSize: '0.875rem', marginTop: 6 }}>
              Te respondemos en menos de 24 horas hábiles.
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'var(--off-white)',
              border: 'none',
              width: 36,
              height: 36,
              borderRadius: 8,
              cursor: 'pointer',
              fontSize: '1.2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--navy)',
              flexShrink: 0,
              marginLeft: 16,
            }}
          >
            ×
          </button>
        </div>

        {status === 'sent' ? (
          <div style={{ textAlign: 'center', padding: '32px 0' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: 16 }}>🎉</div>
            <h3 style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--navy)', marginBottom: 8 }}>
              ¡Cotización recibida!
            </h3>
            <p style={{ color: '#6b7a8d', marginBottom: 24 }}>
              Nuestro equipo te contactará muy pronto con la propuesta personalizada.
            </p>
            <button className="btn-primary" onClick={onClose} style={{ margin: '0 auto' }}>
              Cerrar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nombre o Empresa *</label>
              <input
                className="form-control"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                placeholder="Tu nombre o empresa"
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
              <div className="form-group">
                <label>Correo electrónico *</label>
                <input
                  className="form-control"
                  type="email"
                  name="correo"
                  value={form.correo}
                  onChange={handleChange}
                  placeholder="correo@empresa.cl"
                  required
                />
              </div>
              <div className="form-group">
                <label>Teléfono</label>
                <input
                  className="form-control"
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                  placeholder="+56 9 XXXX XXXX"
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
              <div className="form-group">
                <label>Tipo de uniforme *</label>
                <select className="form-control" name="tipo" value={form.tipo} onChange={handleChange} required>
                  <option value="">Selecciona...</option>
                  {uniformTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Cantidad estimada</label>
                <input
                  className="form-control"
                  name="cantidad"
                  value={form.cantidad}
                  onChange={handleChange}
                  placeholder="Ej: 100 unidades"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 8, padding: '15px' }}>
              Enviar cotización →
            </button>

            <p style={{ textAlign: 'center', fontSize: '0.78rem', color: '#9baab8', marginTop: 14 }}>
              🔒 Tu información es confidencial y no será compartida.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
