"use client";

import { useState, type FormEvent } from "react";

/**
 * Formulario sin backend: arma un mail con los datos y abre
 * el cliente de correo de quien escribe. Se puede conectar
 * más adelante a un servicio de envío (Resend, Formspree, etc.).
 */
export function FormContacto({ email }: { email: string }) {
  const [enviado, setEnviado] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const asunto = `Consulta web · ${d.get("motivo")} · ${d.get("nombre")}`;
    const cuerpo = [
      `Nombre: ${d.get("nombre")}`,
      `Email: ${d.get("email")}`,
      `Motivo: ${d.get("motivo")}`,
      `Fecha del evento: ${d.get("fecha") || "-"}`,
      "",
      `${d.get("mensaje")}`,
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    setEnviado(true);
  }

  const campo =
    "w-full rounded-xl border border-noche/15 bg-lana px-4 py-3 text-noche placeholder:text-noche/40 outline-none transition focus:border-remolacha focus:ring-2 focus:ring-remolacha/20";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-1.5 text-sm font-medium">
        Nombre
        <input name="nombre" required autoComplete="name" className={campo} placeholder="Tu nombre" />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Email
        <input name="email" type="email" required autoComplete="email" className={campo} placeholder="vos@mail.com" />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Motivo
        <select name="motivo" className={campo} defaultValue="Contratación">
          <option>Contratación</option>
          <option>Prensa</option>
          <option>Festival</option>
          <option>Otro</option>
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Fecha del evento <span className="sr-only">(opcional)</span>
        <input name="fecha" type="date" className={campo} />
      </label>
      <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
        Mensaje
        <textarea
          name="mensaje"
          required
          rows={5}
          className={`${campo} resize-y`}
          placeholder="Contanos sobre tu evento, lugar y cantidad de público"
        />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          className="rounded-full bg-remolacha px-7 py-3 font-semibold text-crema transition hover:bg-noche"
        >
          Enviar consulta
        </button>
        {enviado && (
          <p className="text-sm text-noche/70" role="status">
            Se abrió tu correo con el mensaje listo para enviar.
          </p>
        )}
      </div>
    </form>
  );
}
