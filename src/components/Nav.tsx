"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#shows", label: "Shows" },
  { href: "#contacto", label: "Contacto" },
];

export function Nav({ nombre }: { nombre: string }) {
  const [abierto, setAbierto] = useState(false);
  const [scrolleado, setScrolleado] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolleado(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolleado || abierto
          ? "bg-noche/90 backdrop-blur-md border-b border-crema/10"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 text-crema">
        <a href="#inicio" className="font-display text-2xl tracking-tight">
          {nombre}
        </a>

        <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="opacity-80 transition hover:text-algarrobo hover:opacity-100"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contacto"
              className="rounded-full bg-algarrobo px-5 py-2 text-noche transition hover:bg-crema"
            >
              Contratar
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="md:hidden p-2 -mr-2"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          onClick={() => setAbierto((v) => !v)}
        >
          <span className="block h-0.5 w-6 bg-crema transition" style={abierto ? { transform: "translateY(4px) rotate(45deg)" } : undefined} />
          <span className="mt-1.5 block h-0.5 w-6 bg-crema transition" style={abierto ? { transform: "translateY(-4px) rotate(-45deg)" } : undefined} />
        </button>
      </nav>

      {abierto && (
        <ul className="flex flex-col gap-1 px-6 pb-6 text-crema md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setAbierto(false)}
                className="block py-3 font-display text-3xl"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
