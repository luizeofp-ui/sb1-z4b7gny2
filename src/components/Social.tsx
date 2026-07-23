import { useEffect, useRef } from "react";

interface SocialItem {
  id: string;
  image: string;
  alt: string;
  link: string;
}

const socials: SocialItem[] = [
  {
    id: "behance",
    image:
      "https://bffcbzhsdemnkislcmhp.supabase.co/storage/v1/object/public/Teste%201/Photos/portfolio.webp",
    alt: "Behance",
    link: "https://www.behance.net/ofelipedsgn",
  },
  {
    id: "instagram",
    image:
      "https://bffcbzhsdemnkislcmhp.supabase.co/storage/v1/object/public/Teste%201/Photos/Insta.webp",
    alt: "Instagram",
    link: "https://www.instagram.com/ofpdsgn/",
  },
  {
    id: "whatsapp",
    image:
      "https://bffcbzhsdemnkislcmhp.supabase.co/storage/v1/object/public/Teste%201/Photos/whatsapp.webp",
    alt: "WhatsApp",
    link: "https://wa.link/qx0h5f",
  },
];

export default function Social() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll("[data-reveal]");

    if (!elements) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target as HTMLElement;
          const delay = Number(el.dataset.delay ?? 0);

          setTimeout(() => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            el.style.filter = "blur(0)";
          }, delay);

          observer.unobserve(el);
        });
      },
      {
        threshold: 0.2,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
<section
  ref={sectionRef}
  className="w-full px-6 pt-0 pb-8"
>
      <div className="mx-auto max-w-[1200px]">

<div className="flex justify-center items-center gap-3 md:gap-8 w-full">

  {socials.map((social, index) => (
    <a
      key={social.id}
      href={social.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={social.alt}
      data-reveal
      data-delay={index * 150}
style={{
  opacity: 0,
  transform: "translateY(50px) scale(0.96)",
  filter: "blur(8px)",
  transition:
    "opacity 1s cubic-bezier(.22,1,.36,1), transform 1s cubic-bezier(.22,1,.36,1), filter 1s cubic-bezier(.22,1,.36,1)",
}}
  className="
    flex-1
    max-w-[320px]
    min-w-0
    md:h-[285px]
    transition-all
    duration-500
    hover:-translate-y-2
    hover:scale-[1.05]
"
    >
<img
  src={social.image}
  alt={social.alt}
  loading="lazy"
  className="
    block
    w-full
    h-full
    object-contain
    object-top
  "
/>
    </a>
  ))}

</div>

        <p
          data-reveal
          className="mt-16 text-center text-sm font-medium"
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            color: "#3B55BE",
            transition:
              "opacity .9s cubic-bezier(.22,1,.36,1) .3s, transform .9s cubic-bezier(.22,1,.36,1) .3s",
          }}
        >
          © {new Date().getFullYear()} Felipe Santos — Todos os direitos reservados
        </p>

      </div>
    </section>
  );
}