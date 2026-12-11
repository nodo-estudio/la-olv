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
    "w-full rounded-xl border border-crema/15 bg-negro/60 px-4 py-3 text-crema placeholder:text-crema/35 outline-none transition [color-scheme:dark] focus:border-oro focus:ring-2 focus:ring-oro/25";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 text-crema/80 sm:grid-cols-2">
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
          <option>Peña o festival</option>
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
          placeholder="Contanos sobre tu peña o evento: lugar, fecha y cantidad de público"
        />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          className="rounded-full bg-oro px-7 py-3 font-semibold text-negro transition hover:bg-brillo"
        >
          Enviar consulta
        </button>
        {enviado && (
          <p className="text-sm text-crema/70" role="status">
            Se abrió tu correo con el mensaje listo para enviar.
          </p>
        )}
      </div>
    </form>
  );
}
