import { FormContacto } from "@/components/FormContacto";
import { Guarda } from "@/components/Guarda";
import { Nav } from "@/components/Nav";
import { Paisaje } from "@/components/Paisaje";
import { banda, contacto, shows } from "@/data/banda";

export default function Home() {
  const [destacado, ...resto] = shows;

  return (
    <>
      <Nav nombre={banda.nombre} />

      <main className="flex-1">
        {/* ───────────── INICIO ───────────── */}
        <section id="inicio" className="grano relative overflow-hidden bg-noche text-crema">
          <Paisaje className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-r from-noche via-noche/70 to-transparent" />

          <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-6 pt-24 pb-32">
            <p className="aparecer mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-algarrobo">
              Folklore argentino
            </p>
            <h1 className="aparecer aparecer-2 font-display text-[clamp(4.5rem,16vw,12rem)] leading-[0.85] tracking-tight">
              {banda.nombre}
            </h1>
            <p className="aparecer aparecer-3 mt-8 max-w-md text-lg text-crema/80 sm:text-xl">
              {banda.bajada}.
            </p>
            <div className="aparecer aparecer-3 mt-10 flex flex-wrap gap-4">
              <a
                href="#shows"
                className="rounded-full bg-algarrobo px-7 py-3 font-semibold text-noche transition hover:bg-crema"
              >
                Ver shows
              </a>
              <a
                href="#contacto"
                className="rounded-full border border-crema/30 px-7 py-3 font-semibold transition hover:border-crema hover:bg-crema/10"
              >
                Contratar
              </a>
            </div>
          </div>
        </section>

        <Guarda />

        {/* Sobre la banda (parte de Inicio) */}
        <section aria-labelledby="sobre" className="bg-crema">
          <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-[1.1fr_1fr] md:py-32">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-remolacha">
                La banda
              </p>
              <h2 id="sobre" className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                Música de la tierra,{" "}
                <em className="text-tierra">para bailar y escuchar</em>.
              </h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-noche/80">
                {banda.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <ul className="mt-10 flex flex-wrap gap-2">
                {banda.ritmos.map((r) => (
                  <li
                    key={r}
                    className="rounded-full border border-tierra/30 px-4 py-1.5 text-sm text-tierra"
                  >
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-10">
              <dl className="grid grid-cols-3 gap-4 border-y border-noche/15 py-8">
                {banda.datos.map((d) => (
                  <div key={d.etiqueta}>
                    <dt className="sr-only">{d.etiqueta}</dt>
                    <dd className="font-display text-4xl text-remolacha sm:text-5xl">{d.valor}</dd>
                    <dd className="mt-1 text-sm text-noche/60">{d.etiqueta}</dd>
                  </div>
                ))}
              </dl>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.35em] text-noche/50">
                  Integrantes
                </h3>
                <ul className="mt-4 divide-y divide-noche/10">
                  {banda.integrantes.map((m) => (
                    <li key={m.nombre} className="flex items-baseline justify-between gap-4 py-4">
                      <span className="font-display text-2xl">{m.nombre}</span>
                      <span className="text-right text-sm text-noche/60">{m.rol}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── SHOWS ───────────── */}
        <section id="shows" className="grano bg-nogal text-crema">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-algarrobo">
                  Shows
                </p>
                <h2 className="mt-4 font-display text-4xl sm:text-6xl">Escenarios que nos marcaron</h2>
              </div>
              <p className="max-w-sm text-crema/60">
                Algunas de las presentaciones más importantes de nuestro recorrido.
              </p>
            </div>

            {destacado && (
              <article className="mt-16 grid overflow-hidden rounded-3xl bg-remolacha md:grid-cols-[auto_1fr]">
                <div className="flex flex-row items-baseline gap-3 bg-noche/25 p-8 md:flex-col md:items-start md:justify-center md:px-12">
                  <span className="font-display text-5xl md:text-7xl">{destacado.anio}</span>
                  <span className="text-sm uppercase tracking-[0.3em] text-crema/70">
                    {destacado.fecha}
                  </span>
                </div>
                <div className="p-8 md:p-12">
                  <span className="inline-block rounded-full bg-algarrobo px-3 py-1 text-xs font-bold uppercase tracking-wider text-noche">
                    Destacado
                  </span>
                  <h3 className="mt-4 font-display text-3xl sm:text-4xl">{destacado.evento}</h3>
                  <p className="mt-2 text-crema/80">{destacado.lugar}</p>
                  <p className="mt-6 max-w-xl text-lg">{destacado.detalle}</p>
                </div>
              </article>
            )}

            <ol className="mt-6 divide-y divide-crema/10 border-y border-crema/10">
              {resto.map((s) => (
                <li
                  key={s.evento + s.anio}
                  className="group grid gap-2 py-8 transition sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-8"
                >
                  <span className="text-sm uppercase tracking-[0.25em] text-algarrobo">
                    {s.fecha} {s.anio}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl transition group-hover:text-algarrobo sm:text-3xl">
                      {s.evento}
                    </h3>
                    <p className="mt-2 text-crema/60">{s.detalle}</p>
                  </div>
                  <span className="text-sm text-crema/70 sm:text-right">{s.lugar}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Guarda fondo="var(--color-yerba)" rombo="var(--color-algarrobo)" centro="var(--color-remolacha)" />

        {/* ───────────── CONTACTO ───────────── */}
        <section id="contacto" className="bg-crema">
          <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-[1fr_1.3fr] md:py-32">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-remolacha">
                Contacto
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
                Llevemos la peña a tu escenario.
              </h2>
              <p className="mt-6 text-lg text-noche/70">
                Festivales, fiestas, eventos privados o prensa: escribinos y te respondemos a la brevedad.
              </p>

              <dl className="mt-10 space-y-6">
                <div>
                  <dt className="text-xs uppercase tracking-[0.3em] text-noche/50">Email</dt>
                  <dd>
                    <a href={`mailto:${contacto.email}`} className="font-display text-2xl hover:text-remolacha">
                      {contacto.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.3em] text-noche/50">WhatsApp</dt>
                  <dd>
                    <a
                      href={`https://wa.me/${contacto.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-2xl hover:text-remolacha"
                    >
                      {contacto.telefono}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.3em] text-noche/50">Redes</dt>
                  <dd className="mt-2 flex flex-wrap gap-3">
                    {contacto.redes.map((r) => (
                      <a
                        key={r.nombre}
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-noche/20 px-4 py-2 text-sm font-medium transition hover:border-remolacha hover:bg-remolacha hover:text-crema"
                      >
                        {r.nombre}
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-3xl bg-lana p-6 shadow-[0_30px_60px_-30px_rgba(23,17,12,0.35)] ring-1 ring-noche/5 sm:p-10">
              <FormContacto email={contacto.email} />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-noche text-crema/60">
        <Guarda className="opacity-90" />
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-sm">
          <span className="font-display text-xl text-crema">{banda.nombre}</span>
          <span>© {banda.nombre} · Folklore argentino</span>
        </div>
      </footer>
    </>
  );
}
