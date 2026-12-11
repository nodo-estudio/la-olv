"use client";

import { useState, type FormEvent } from "react";

type Estado = "inicial" | "enviando" | "ok" | "error" | "correo";

/**
 * Con `accessKey` (Web3Forms) el mensaje se envía directo al email de la banda.
 * Sin clave, arma el mail y abre el programa de correo de quien escribe.
 */
export function FormContacto({ email, accessKey }: { email: string; accessKey?: string }) {
  const [estado, setEstado] = useState<Estado>("inicial");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const asunto = `Consulta web · ${d.get("motivo")} · ${d.get("nombre")}`;
    const cuerpo = [
      `Nombre: ${d.get("nombre")}`,
      `Email: ${d.get("email")}`,
      `Motivo: ${d.get("motivo")}`,
      `Fecha del evento: ${d.get("fecha") || "-"}`,
      "",
      `${d.get("mensaje")}`,
    ].join("\n");

    if (!accessKey) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
      setEstado("correo");
      return;
    }

    setEstado("enviando");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: asunto,
          from_name: "Web La Olvidada",
          replyto: d.get("email"),
          name: d.get("nombre"),
          email: d.get("email"),
          motivo: d.get("motivo"),
          fecha_del_evento: d.get("fecha") || "-",
          message: d.get("mensaje"),
          botcheck: d.get("botcheck") ? true : "",
        }),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.success) {
        setEstado("ok");
        form.reset();
      } else {
        setEstado("error");
      }
    } catch {
      setEstado("error");
    }
  }

  const campo =
    "block w-full min-w-0 max-w-full rounded-xl border border-crema/15 bg-negro/60 px-4 py-3 text-crema placeholder:text-crema/55 outline-none transition-[border-color,box-shadow] duration-200 [color-scheme:dark] focus:border-oro focus:ring-2 focus:ring-oro/25 focus-visible:outline-none";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 text-crema/80 sm:grid-cols-2">
      {/* trampa anti-spam: las personas no la ven */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <label className="grid min-w-0 gap-1.5 text-sm font-medium">
        Nombre
        <input name="nombre" required autoComplete="name" className={campo} placeholder="Tu nombre" />
      </label>
      <label className="grid min-w-0 gap-1.5 text-sm font-medium">
        Email
        <input name="email" type="email" required autoComplete="email" className={campo} placeholder="vos@mail.com" />
      </label>
      <label className="grid min-w-0 gap-1.5 text-sm font-medium">
        Motivo
        <select name="motivo" className={campo} defaultValue="Contratación">
          <option>Contratación</option>
          <option>Prensa</option>
          <option>Peña o festival</option>
          <option>Otro</option>
        </select>
      </label>
      <label className="grid min-w-0 gap-1.5 text-sm font-medium">
        Fecha del evento <span className="sr-only">(opcional)</span>
        <input name="fecha" type="date" className={`${campo} campo-fecha`} />
      </label>
      <label className="grid min-w-0 gap-1.5 text-sm font-medium sm:col-span-2">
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
          disabled={estado === "enviando"}
          className="presionable rounded-full bg-oro px-7 py-3 font-semibold text-negro hover:bg-brillo disabled:opacity-60"
        >
          {estado === "enviando" ? "Enviando…" : "Enviar consulta"}
        </button>
        <p key={estado} className="aviso text-sm text-crema/70" role="status" aria-live="polite">
          {estado === "ok" && "¡Gracias! Recibimos tu consulta y te respondemos a la brevedad."}
          {estado === "correo" && "Se abrió tu correo con el mensaje listo para enviar."}
          {estado === "error" && (
            <>
              No se pudo enviar. Escribinos a{" "}
              <a href={`mailto:${email}`} className="text-brillo underline">
                {email}
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  );
}
