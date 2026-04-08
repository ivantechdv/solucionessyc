'use client';
import Tilt from './Tilt';

const services = [
  {
    icon: '✏️',
    title: 'Diseño Personalizado',
    desc: 'Creamos uniformes únicos adaptados a la identidad visual y necesidades operativas de tu empresa.',
  },
  {
    icon: '🏅',
    title: 'Uniformes Certificados',
    desc: 'Confeccionamos con materiales homologados que cumplen estándares de seguridad nacionales e internacionales.',
  },
  {
    icon: '🧵',
    title: 'Bordado & Estampado',
    desc: 'Técnicas de alta precisión para aplicar logos, nombres y distintivos con acabado profesional y duradero.',
  },
  {
    icon: '💡',
    title: 'Asesoría Técnica',
    desc: 'Nuestro equipo de expertos te guía en la selección de tejidos, colores y especificaciones técnicas.',
  },
  {
    icon: '🚀',
    title: 'Despacho Nacional',
    desc: 'Entregamos en todo Chile con seguimiento en tiempo real y tiempos de entrega garantizados.',
  },
];

export default function Services() {
  return (
    <section
      id="servicios"
      className="section-padding overflow-hidden relative"
      style={{
        background: 'linear-gradient(180deg, #091020 0%, #1a2b4a 100%)',
      }}
    >
      {/* Decorative accent */}
      <div
        className="animate-pulse-soft"
        style={{
          position: 'absolute',
          bottom: -150,
          left: -150,
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(126,186,69,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container-wide relative z-10">
        <div className="reveal text-center">
          <div className="section-label" style={{ backgroundColor: '#7eba45', color: '#ffffff', border: 'none', marginBottom: '1rem' }}>Lo que hacemos</div>
          <h2 className="section-title" style={{ color: '#ffffff', textShadow: '0 2px 10px rgba(0,0,0,0.5)', fontSize: '3rem', fontWeight: 900, marginBottom: '1.5rem' }}>Nuestros Servicios</h2>
          <p className="section-subtitle" style={{ color: '#ffffff', opacity: 1, fontSize: '1.2rem', textShadow: '0 1px 5px rgba(0,0,0,0.3)', textAlign: 'center', margin: '0 auto', maxWidth: '850px' }}>
            Soluciones completas de principio a fin para vestir a tu equipo con los más altos estándares de calidad y diseño técnico en Chile.
          </p>
        </div>

        {/* Spacer to force separation */}
        <div className="h-20 w-full" aria-hidden="true"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="reveal h-full"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <Tilt intensity={12} className="h-full">
                <div className="glass-card h-full p-10 rounded-[2rem] border border-white/20 hover:border-[#7eba45]/50 transition-colors group flex flex-col items-center text-center">
                  <div
                    className="w-16 h-16 bg-[#7eba45]/30 text-[#adda2d] rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 group-hover:bg-[#7eba45] group-hover:text-white transition-all duration-500 shadow-[0_4px_15px_rgba(126,186,69,0.4)]"
                  >
                    {s.icon}
                  </div>
                  <h3 className="font-bold text-xl mb-4 group-hover:text-[#adda2d] transition-colors" style={{ color: '#ffffff', textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
                    {s.title}
                  </h3>
                  <p className="text-base leading-relaxed group-hover:text-white transition-colors" style={{ color: '#d1d9e0' }}>
                    {s.desc}
                  </p>
                </div>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
