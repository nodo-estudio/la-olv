"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Lista que muestra sus elementos uno tras otro cuando entra en pantalla.
 * Sin JavaScript, o si ya está a la vista al cargar, se ve completa
 * desde el principio (los estilos están en globals.css).
 */
export function Revelar({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) return; // ya visible: no esconder nada

    el.dataset.revelar = "pendiente";
    const io = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          el.dataset.revelar = "visible";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
