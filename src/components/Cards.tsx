import { useEffect, useRef } from 'react';

interface Card {
  id: string;
  image: string;
  alt: string;
  link: string;
}

const cards: Card[] = [
  {
    id: 'artes',
    image:
      'https://bffcbzhsdemnkislcmhp.supabase.co/storage/v1/object/public/Teste%201/Photos/Artes.webp',
    alt: 'Artes personalizadas',
    link: 'https://wa.link/bjsg5s',
  },
  {
    id: 'sites',
    image:
      'https://bffcbzhsdemnkislcmhp.supabase.co/storage/v1/object/public/Teste%201/Photos/Sites.webp',
    alt: 'Sites profissionais',
    link: 'https://wa.link/njdnr3',
  },
];

export default function Cards() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll('[data-reveal]');

    if (!items) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target as HTMLElement;
          const delay = Number(el.dataset.delay || 0);

          setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            el.style.filter = 'blur(0)';
          }, delay);

          observer.unobserve(el);
        });
      },
      {
        threshold: 0.15,
      }
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
<section
  id="cards"
  ref={sectionRef}
  className="w-full pt-0 pb-8 px-6"
>
      <div className="max-w-[1200px] mx-auto">

        <div className="flex flex-col items-center gap-2">

{cards.map((card, idx) => (
  <a
    key={card.id}
    href={card.link}
    aria-label={card.alt}
    data-reveal
    data-delay={idx * 180}
style={{
  opacity: 0,
  transform: "translateY(50px) scale(0.96)",
  filter: "blur(8px)",
  transition:
    "opacity 1s cubic-bezier(0.22,1,0.36,1), transform 1s cubic-bezier(0.22,1,0.36,1), filter 1s cubic-bezier(0.22,1,0.36,1)",
}}
    className="
      block
      w-full
      max-w-4xl
      transition-all
      duration-500
      hover:-translate-y-2
      hover:scale-[1.02]
    "
  >
    <img
      src={card.image}
      alt={card.alt}
      loading="lazy"
      className="
        block
        w-full
        h-auto
        object-contain
      "
    />
  </a>
))}

        </div>

      </div>
    </section>
  );
}