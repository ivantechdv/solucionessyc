'use client';
import Image from 'next/image';
import Tilt from './Tilt';

export default function About() {
  const values = [
    { icon: '🎯', title: 'Identidad corporativa', desc: 'Cada uniforme refleja la esencia y valores de tu empresa.' },
    { icon: '🛡️', title: 'Calidad certificada', desc: 'Materiales de alta durabilidad que cumplen estándares industriales.' },
    { icon: '🚚', title: 'Despacho nacional', desc: 'Llevamos tus uniformes a cualquier rincón de Chile.' },
    { icon: '💬', title: 'Asesoría integral', desc: 'Te acompañamos desde el diseño hasta la entrega final.' },
  ];

  return (
    <section id="nosotros" className="section-padding bg-[var(--white)] overflow-hidden">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Left: Interactive Image with Tilt */}
          <div className="reveal order-last lg:order-first">
            <Tilt intensity={20}>
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border border-black/5">
                <Image
                  src="/about-3d.png"
                  alt="Calidad Soluciones SYC"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                
                {/* Floating Micro-Card inside the image area */}
                <div className="absolute bottom-8 left-8 right-8 glass-card p-6 rounded-2xl border border-white/20">
                  <div className="text-white font-bold text-lg mb-1">✓ Calidad Premium</div>
                  <div className="text-white/70 text-sm">Nuestras telas están certificadas para resistir el uso rudo manteniendo la elegancia.</div>
                </div>
              </div>
            </Tilt>
          </div>

          {/* Right: Text Content */}
          <div className="reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="section-label">Quiénes Somos</div>
            <h2 className="section-title text-[#0a1628]">
              Profesionalismo que se viste de{' '}
              <span className="text-[var(--primary)]">confianza</span>
            </h2>
            <p className="section-subtitle mb-8 text-[#506677]">
              En Soluciones SYC llevamos más de una década vistiendo a los equipos más exigentes
              de Chile. Somos expertos en diseño, fabricación y distribución de uniformes
              corporativos que transmiten identidad, compromiso y profesionalismo.
            </p>
            
            {/* Values Mini-Grid */}
            <div className="grid sm:grid-cols-2 gap-6 mt-12">
              {values.map((v, i) => (
                <div 
                  key={v.title} 
                  className="reveal flex gap-4 items-start"
                  style={{ transitionDelay: `${0.3 + i * 0.1}s` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center text-2xl">
                    {v.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0a1628] mb-1">{v.title}</h3>
                    <p className="text-sm text-[#6b7a8d] leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-12 p-8 bg-gradient-to-br from-[#091020] to-[#1a2b4a] rounded-2xl border-l-4 border-[var(--primary)] shadow-lg reveal"
              style={{ transitionDelay: '0.6s' }}
            >
              <p className="text-white/90 italic text-lg leading-relaxed">
                &ldquo;Vestimos equipos que transmiten identidad y compromiso en todo Chile.&rdquo;
              </p>
              <div className="flex items-center gap-4 mt-6">
                <div className="w-10 h-1bg-[var(--primary)] rounded-full mr-2" />
                <p className="text-[var(--primary-light)] font-bold text-sm tracking-widest uppercase">
                  Equipo Soluciones SYC
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
