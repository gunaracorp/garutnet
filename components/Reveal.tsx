"use client";

import { useEffect, useRef } from "react";

export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => el.classList.add("reveal-in");

    // IntersectionObserver untuk animasi saat elemen masuk viewport
    if (typeof IntersectionObserver !== "undefined") {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              show();
              obs.disconnect();
            }
          });
        },
        { threshold: 0.05 }
      );
      obs.observe(el);

      // Fallback: jika lolos dari deteksi (lompatan scroll/keyboard),
      // tampilkan otomatis setelah 2,5 detik supaya konten tidak pernah hilang.
      const t = window.setTimeout(show, 2500);
      return () => {
        obs.disconnect();
        window.clearTimeout(t);
      };
    }

    show();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
