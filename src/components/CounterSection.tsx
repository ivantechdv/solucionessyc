'use client';
import { useEffect, useState, useRef } from 'react';

interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  label: string;
}

function CounterItem({ end, duration = 2000, suffix = '', label }: CounterProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const countRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return (
    <div ref={countRef} className="flex flex-col items-center text-center reveal">
      <div className="text-4xl md:text-5xl font-black text-white mb-2">
        {count}{suffix}
      </div>
      <div className="text-sm md:text-base font-semibold text-white/60 tracking-widest uppercase">
        {label}
      </div>
    </div>
  );
}

export default function CounterSection() {
  return (
    <section className="bg-[var(--navy)] py-40 border-y border-white/5">
      <div className="container-wide ">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 p-10">
          <CounterItem end={500} suffix="+" label="Clientes Satisfechos" />
          <CounterItem end={10} suffix="+" label="Años de Experiencia" />
          <CounterItem end={15000} suffix="+" label="Prendas Fabricadas" />
          <CounterItem end={100} suffix="%" label="Cobertura Nacional" />
        </div>
      </div>
    </section>
  );
}
