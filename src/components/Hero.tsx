import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onScrollToCards: () => void;
}

export default function Hero({ onScrollToCards }: HeroProps) {
  const imgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const targets = [imgRef.current, textRef.current].filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = '1';
            (entry.target as HTMLElement).style.transform = 'translateY(0) scale(1.05)';
            (entry.target as HTMLElement).style.filter = 'blur(0)';
          }
        });
      },
      { threshold: 0.1 }
    );
    targets.forEach((t) => t && observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full overflow-hidden">
      {/* Headline image */}
      <div
        ref={imgRef}
        style={{
          opacity: 0,
          transform: 'translateY(30px) scale(1.05)',
          filter: 'blur(6px)',
          transition: 'opacity 1.1s cubic-bezier(0.22,1,0.36,1), transform 1.1s cubic-bezier(0.22,1,0.36,1), filter 1.1s cubic-bezier(0.22,1,0.36,1)',
        }}
        className="w-full"
      >
<img
  src="https://bffcbzhsdemnkislcmhp.supabase.co/storage/v1/object/public/Teste%201/Photos/Headline-page.webp"
  alt="ofpdsgn — Design profissional"
  className="w-full block"
  loading="eager"
  fetchPriority="high"
/>
      </div>

      {/* Hero text */}
      <div
        ref={textRef}
        style={{
          opacity: 0,
          transform: 'translateY(24px)',
          transition: 'opacity 1s cubic-bezier(0.22,1,0.36,1) 0.25s, transform 1s cubic-bezier(0.22,1,0.36,1) 0.25s',
        }}
        className="max-w-3xl mx-auto px-6 pt-6 pb-10 text-center"
      >
        <h1
          className="text-2xl sm:text-3xl md:text-4xl font-bold mb-5 leading-tight"
          style={{ color: '#3B55BE' }}
        >
          Olá, Seja bem vindo(a)!
        </h1>
        <p
          className="text-lg sm:text-xl md:text-2xl font-medium leading-relaxed"
          style={{ color: '#3B55BE' }}
        >
          Mais abaixo você pode conferir as opções de{' '}
          <strong className="font-bold">orçamento e possíveis dúvidas.</strong>
        </p>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-4">
          <button
            onClick={onScrollToCards}
            aria-label="Rolar para os cards"
            className="bounce-anim w-12 h-12 rounded-full border-2 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{
              borderColor: '#3B55BE',
              color: '#3B55BE',
              background: 'transparent',
              transition: 'background 0.3s, color 0.3s',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = '#3B55BE';
              (e.currentTarget as HTMLButtonElement).style.color = '#FBF1E5';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
              (e.currentTarget as HTMLButtonElement).style.color = '#3B55BE';
            }}
          >
            <ChevronDown size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
