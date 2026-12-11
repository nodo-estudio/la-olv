import Image from "next/image";
import { FormContacto } from "@/components/FormContacto";
import { Meandro } from "@/components/Meandro";
import { Nav } from "@/components/Nav";
import { banda, contacto, integrantes, shows } from "@/data/banda";
import ilustracion from "../../public/fotos/ilustracion.jpg";
import logo from "../../public/logo.png";

function Etiqueta({ children }: { children: React.ReactNode }) {
  return <p className="font-script text-4xl leading-none text-brillo sm:text-5xl">{children}</p>;
}

export default function Home() {
  return (
    <>
      <Nav nombre={banda.nombre} />

      <main className="flex-1">
        {/* ───────────── INICIO ───────────── */}
        <section id="inicio" className="grano relative overflow-hidden bg-negro">
          <div
            aria-hidden="true"
            className="absolute -right-40 top-1/4 h-[36rem] w-[36rem] rounded-full bg-cedro/20 blur-3xl"
          />
          <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-14 px-6 pt-28 pb-20 md:grid-cols-[1.15fr_1fr] md:pt-24">
            <div>
              <p className="aparecer text-xs font-semibold uppercase tracking-[0.35em] text-oro">
                Folklore · {banda.origen}
              </p>
              <h1 className="aparecer aparecer-2 mt-6 font-script text-[clamp(4.5rem,13vw,9.5rem)] leading-[0.9] texto-oro pb-4">
                {banda.nombre}
              </h1>
              <p className="aparecer aparecer-3 mt-4 max-w-lg font-display text-2xl leading-snug text-crema/85 sm:text-3xl">
                Folklore argentino de raíz, con un sonido moderno.
              </p>
              <div className="aparecer aparecer-3 mt-10 flex flex-wrap gap-4">
                <a
                  href="#integrantes"
                  className="rounded-full bg-oro px-7 py-3 font-semibold text-negro transition hover:bg-brillo"
                >
                  Conocé la banda
                </a>
                <a
                  href="#contacto"
                  className="rounded-full border border-crema/30 px-7 py-3 font-semibold text-crema transition hover:border-oro hover:text-brillo"
                >
                  Contratanos
                </a>
              </div>
            </div>

            <div className="aparecer aparecer-2 relative mx-auto w-full max-w-sm md:max-w-none">
              <div className="overflow-hidden rounded-t-full border border-oro/50 p-2">
                <Image
                  src={ilustracion}
                  alt="Ilustración de bandoneón, flauta traversa, guitarra y palillos"
                  preload
                  sizes="(min-width: 768px) 45vw, 90vw"
                  className="aspect-[4/5] w-full rounded-t-full object-cover"
                />
              </div>
              <Image
                src={logo}
                alt={`Logo de ${banda.nombre}`}
                width={180}
                height={180}
                className="absolute -bottom-8 -left-6 w-32 rounded-full shadow-[0_0_60px_rgba(236,212,138,0.25)] sm:w-44"
              />
            </div>
          </div>
        </section>

        <Meandro />

        {/* Sobre la banda (parte de Inicio) */}
        <section aria-labelledby="sobre" className="madera">
          <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-[1.2fr_1fr] md:py-32">
            <div>
              <Etiqueta>Nuestra historia</Etiqueta>
              <h2 id="sobre" className="mt-4 font-display text-4xl font-medium leading-tight text-marfil sm:text-6xl">
                Un sonido nuevo para el folklore de siempre.
              </h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-crema/90">
                {banda.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-end gap-10">
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-brillo/25 bg-brillo/25">
                {[
                  { v: banda.desde, e: "Desde" },
                  { v: String(integrantes.length), e: "Músicos" },
                  { v: "Chubut", e: "Comodoro Rivadavia", ancho: true },
                ].map((d) => (
                  <div key={d.e} className={`bg-madera/90 p-6 ${d.ancho ? "col-span-2" : ""}`}>
                    <dt className="text-xs uppercase tracking-[0.3em] text-crema/70">{d.e}</dt>
                    <dd className="mt-1 font-display text-5xl text-brillo">{d.v}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-crema/70">
                  Lo que tocamos
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {banda.ritmos.map((r) => (
                    <li
                      key={r}
                      className="rounded-full border border-brillo/40 bg-negro/20 px-4 py-1.5 font-display text-lg text-marfil"
                    >
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <Meandro />

        {/* ───────────── INTEGRANTES ───────────── */}
        <section id="integrantes" className="grano bg-negro">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <div className="text-center">
              <Etiqueta>Quiénes somos</Etiqueta>
              <h2 className="mt-4 font-display text-4xl font-medium text-marfil sm:text-6xl">Integrantes</h2>
            </div>

            <ul className="mx-auto mt-16 grid max-w-xs grid-cols-1 gap-x-5 gap-y-12 sm:max-w-none sm:grid-cols-3 lg:grid-cols-5">
              {integrantes.map((m) => (
                <li key={m.nombre} className="group text-center">
                  <div className="rounded-t-full border border-oro/40 p-1.5 transition group-hover:border-brillo">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
                      {m.foto ? (
                        <Image
                          src={m.foto}
                          alt={`${m.nombre}, ${m.instrumento.toLowerCase()}`}
                          fill
                          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 320px"
                          className="object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                        />
                      ) : (
                        <div className="madera flex h-full flex-col items-center justify-center gap-3 p-4">
                          <Image src={logo} alt="" width={72} height={72} className="rounded-full opacity-70" />
                          <span className="text-xs uppercase tracking-[0.25em] text-crema/70">
                            Foto próximamente
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-2xl leading-tight text-marfil">{m.nombre}</h3>
                  <p className="mt-1 text-sm text-oro">{m.instrumento}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Meandro />

        {/* ───────────── SHOWS ───────────── */}
        <section id="shows" className="bg-carbon">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <Etiqueta>En vivo</Etiqueta>
            <h2 className="mt-4 font-display text-4xl font-medium text-marfil sm:text-6xl">Shows</h2>

            {shows.length > 0 ? (
              <ol className="mt-14 divide-y divide-crema/10 border-y border-crema/10">
                {shows.map((s) => (
                  <li
                    key={s.evento + s.fecha}
                    className="group grid gap-2 py-8 sm:grid-cols-[10rem_1fr_auto] sm:items-baseline sm:gap-8"
                  >
                    <span className="text-sm uppercase tracking-[0.25em] text-oro">{s.fecha}</span>
                    <div>
                      <h3 className="font-display text-3xl text-marfil transition group-hover:text-brillo">
                        {s.evento}
                      </h3>
                      {s.detalle && <p className="mt-2 text-crema/60">{s.detalle}</p>}
                    </div>
                    <span className="text-sm text-crema/70 sm:text-right">{s.lugar}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="mt-14 grid overflow-hidden rounded-3xl border border-oro/30 md:grid-cols-[1.3fr_1fr]">
                <div className="p-8 sm:p-12">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-oro">
                    Agenda en preparación
                  </p>
                  <p className="mt-5 font-display text-3xl leading-snug text-marfil sm:text-4xl">
                    Desde {banda.desde} venimos tocando en peñas de Comodoro Rivadavia y la zona.
                  </p>
                  <p className="mt-5 text-lg text-crema/70">
                    Muy pronto vas a encontrar acá nuestras presentaciones más importantes. Mientras tanto,
                    seguinos en Instagram para enterarte de las próximas fechas.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <a
                      href={contacto.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-oro px-7 py-3 font-semibold text-negro transition hover:bg-brillo"
                    >
                      Seguinos en Instagram
                    </a>
                    <a
                      href="#contacto"
                      className="rounded-full border border-crema/30 px-7 py-3 font-semibold text-crema transition hover:border-oro hover:text-brillo"
                    >
                      Llevanos a tu peña
                    </a>
                  </div>
                </div>
                <div className="madera hidden items-center justify-center p-10 md:flex">
                  <Image
                    src={logo}
                    alt=""
                    width={260}
                    height={260}
                    className="rounded-full shadow-[0_0_80px_rgba(0,0,0,0.5)]"
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        <Meandro />

        {/* ───────────── CONTACTO ───────────── */}
        <section id="contacto" className="grano bg-negro">
          <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-[1fr_1.3fr] md:py-32">
            <div>
              <Etiqueta>Contacto</Etiqueta>
              <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-marfil sm:text-6xl">
                Llevemos el folklore a tu escenario.
              </h2>
              <p className="mt-6 text-lg text-crema/70">
                Peñas, festivales, eventos privados o prensa: escribinos y te respondemos a la brevedad.
              </p>

              <dl className="mt-10 space-y-6">
                <div>
                  <dt className="text-xs uppercase tracking-[0.3em] text-oro">Email</dt>
                  <dd>
                    <a href={`mailto:${contacto.email}`} className="font-display text-2xl text-marfil hover:text-brillo">
                      {contacto.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.3em] text-oro">WhatsApp</dt>
                  <dd>
                    <a
                      href={`https://wa.me/${contacto.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-2xl text-marfil hover:text-brillo"
                    >
                      {contacto.telefono}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.3em] text-oro">Instagram</dt>
                  <dd>
                    <a
                      href={contacto.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-2xl text-marfil hover:text-brillo"
                    >
                      {contacto.instagram.usuario}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-3xl border border-oro/30 bg-carbon p-6 shadow-[0_30px_80px_-30px_rgba(201,165,78,0.25)] sm:p-10">
              <FormContacto email={contacto.email} />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-negro">
        <Meandro />
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-10 text-sm text-crema/60">
          <div className="flex items-center gap-4">
            <Image src={logo} alt="" width={56} height={56} className="rounded-full" />
            <div>
              <p className="font-script text-3xl leading-none text-crema">{banda.nombre}</p>
              <p className="mt-1">Folklore · {banda.origen}</p>
            </div>
          </div>
          <a
            href={contacto.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brillo"
          >
            {contacto.instagram.usuario}
          </a>
        </div>
      </footer>
    </>
  );
}
