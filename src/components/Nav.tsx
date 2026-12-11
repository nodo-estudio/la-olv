"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import logo from "../../public/logo.png";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#integrantes", label: "Integrantes" },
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
          ? "bg-negro/90 backdrop-blur-md border-b border-oro/20"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#inicio" className="flex items-center gap-3">
          <Image src={logo} alt="" width={36} height={36} className="rounded-full" />
          <span className="font-script text-3xl leading-none text-crema">{nombre}</span>
        </a>

        <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="enlace text-crema/75 hover:text-brillo">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contacto"
              className="presionable rounded-full border border-oro px-5 py-2 text-brillo hover:bg-oro hover:text-negro"
            >
              Contratanos
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          onClick={() => setAbierto((v) => !v)}
        >
          <span
            className="block h-0.5 w-6 bg-crema transition-transform duration-200 ease-[var(--ease-out)]"
            style={abierto ? { transform: "translateY(4px) rotate(45deg)" } : undefined}
          />
          <span
            className="mt-1.5 block h-0.5 w-6 bg-crema transition-transform duration-200 ease-[var(--ease-out)]"
            style={abierto ? { transform: "translateY(-4px) rotate(-45deg)" } : undefined}
          />
        </button>
      </nav>

      {abierto && (
        <ul className="menu-movil flex flex-col px-6 pb-6 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setAbierto(false)}
                className="enlace block py-3 font-display text-3xl text-crema hover:text-brillo"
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
