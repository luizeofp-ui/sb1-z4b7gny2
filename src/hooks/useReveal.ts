import { useEffect, useRef } from 'react';

export function useReveal(className: string = 'reveal') {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );

    el.classList.add(className);
    observer.observe(el);

    return () => observer.disconnect();
  }, [className]);

  return ref;
}
