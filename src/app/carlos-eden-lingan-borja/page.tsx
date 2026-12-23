import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClientEffects from "@/components/ClientEffects";
import { LEGAL_LOCATION, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/content";

const PAGE_PATH = "/carlos-eden-lingan-borja/";
const CANONICAL_URL = `${SITE_URL}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Titular de Garaje Listo",
  description:
    "Perfil oficial de titularidad y dirección editorial de garajelisto.com: Carlos Eden Lingan Borja (Charlie Lingan), responsable de las 260 guías técnicas de accesorios para auto en Amazon.",
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "profile",
    locale: "es_US",
    url: CANONICAL_URL,
    siteName: SITE_NAME,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de Garaje Listo",
    description:
      "Conoce al fundador, propietario legal y director editorial detrás de garajelisto.com, nuestras comparativas técnicas de equipamiento automotriz y nuestro canal directo de contacto.",
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${CANONICAL_URL}#profilepage`,
    url: CANONICAL_URL,
    name: "Carlos Eden Lingan Borja (Charlie Lingan) — Titular de Garaje Listo",
    inLanguage: "es",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": "https://charlielingan.com/#person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Fundador, Propietario Legal y Director Editorial de Garaje Listo",
      homeLocation: {
        "@type": "Place",
        name: LEGAL_LOCATION,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />
      <Header />
      <main className="pt-[68px]">
        {/* Layout Variant 1 — Dark Garage Tech Hero + Single-Column Editorial Narrative */}
        <section className="hero relative py-14 sm:py-20">
          <div className="hero-grid" aria-hidden="true" />
          <div className="wrap relative max-w-4xl">
            <div className="mb-5 text-xs text-white/75">
              <Link href="/" className="hover:text-white underline-offset-2 hover:underline">
                Inicio
              </Link>{" "}
              <span className="mx-1.5 opacity-60">/</span>
              <span className="font-semibold text-fxlime">Carlos Eden Lingan Borja</span>
            </div>

            <div className="xrule mb-5" aria-hidden="true" />

            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="chip text-fxlime">Titularidad Verificada · E-E-A-T</span>
              <span className="chip text-white/90">garajelisto.com</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Carlos Eden Lingan Borja (Charlie Lingan) — Titular de Garaje Listo
            </h1>

            <p className="mt-5 max-w-3xl text-base sm:text-lg text-white/80 leading-relaxed">
              Página oficial de identificación editorial y respaldo legal de{" "}
              <strong className="text-white">garajelisto.com</strong>. Aquí exponemos con total
              claridad quién funda, dirige y responde por nuestras 260 guías técnicas y comparativas
              de accesorios automotrices en Amazon Estados Unidos y España.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="glass px-4 py-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-fxlime">
                  Propietario Legal
                </p>
                <p className="mt-1 text-sm font-extrabold text-white">{LEGAL_OWNER}</p>
              </div>
              <div className="glass px-4 py-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-fxlime">
                  Conocido Como
                </p>
                <p className="mt-1 text-sm font-extrabold text-white">Charlie Lingan</p>
              </div>
              <div className="glass px-4 py-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-fxlime">
                  Contacto Oficial
                </p>
                <p className="mt-1 text-sm font-bold">
                  <a
                    href="mailto:info@charlielingan.com"
                    className="text-fxlime underline underline-offset-2 hover:text-white"
                  >
                    info@charlielingan.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="sr-only">
          <Breadcrumbs
            items={[{ name: "Carlos Eden Lingan Borja", href: PAGE_PATH }]}
          />
        </div>

        {/* Single-Column Structured Narrative — Layout Variant 1 */}
        <div className="wrap max-w-4xl py-12 sm:py-16 space-y-8">
          {/* Block 1: Clear Owner Identity & Compliance */}
          <section className="card card-static border-l-4 border-l-fxblue p-6 sm:p-9">
            <span className="eyebrow">Identidad y Gobierno Editorial</span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-fxink">
              Titularidad legal y dirección técnica de garajelisto.com
            </h2>
            <p className="mt-4 text-slate-700 leading-relaxed">
              De manera transparente y directa, <strong>garajelisto.com</strong> es propiedad de{" "}
              <strong>CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan</strong>, quien
              actúa como fundador, propietario legal y director editorial responsable del proyecto
              desde {LEGAL_LOCATION}. Cada comparativa de equipamiento vehicular, tabla de
              compatibilidad por cilindrada y recomendación publicada en Garaje Listo cuenta con
              supervisión editorial identificable.
            </p>
            <p className="mt-3 text-slate-700 leading-relaxed">
              La operación editorial y publicitaria de este sitio cumple rigurosamente las políticas
              de <strong>Google AdSense</strong>, el{" "}
              <strong>Acuerdo Operativo de Amazon Afiliados</strong> (Amazon Associates Operating
              Agreement) para Amazon.com y Amazon.es, así como las directrices{" "}
              <strong>E-E-A-T</strong> de Google. Puedes consultar en detalle nuestra{" "}
              <Link
                href="/divulgacion-de-afiliados/"
                className="font-semibold text-fxbluedeep underline underline-offset-2 hover:text-fxblue"
              >
                Divulgación de Afiliados de Amazon
              </Link>{" "}
              y nuestra{" "}
              <Link
                href="/politica-editorial/"
                className="font-semibold text-fxbluedeep underline underline-offset-2 hover:text-fxblue"
              >
                política editorial automotriz
              </Link>
              .
            </p>
          </section>

          {/* Block 2: Niche Purpose */}
          <section className="rounded-3xl border border-[var(--line)] bg-fxsky/75 p-6 sm:p-9">
            <span className="eyebrow">Propósito Automotriz</span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-fxink">
              Por qué creamos Garaje Listo para comparar accesorios de auto con criterio mecánico
            </h2>
            <p className="mt-4 text-slate-700 leading-relaxed">
              Equipar un automóvil en Amazon suele exponer al conductor a cifras infladas de
              amperios pico, compresores portátiles que se sobrecalientan al segundo neumático o
              cámaras Dash Cam con baterías de litio que fallan bajo el sol del verano.{" "}
              <strong>Garaje Listo</strong> fue construido para traducir fichas eléctricas,
              neumáticas y ópticas en decisiones claras de compra que evitan gastos duplicados y
              emergencias mal resueltas en carretera.
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-[var(--line)] bg-white p-5">
                <p className="text-sm font-extrabold text-fxbluedeep">
                  Arrancadores 12V por cilindrada
                </p>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Contrastamos vatios-hora reales, calibre de pinzas y compatibilidad efectiva para
                  motores de gasolina y diésel antes de recomendar un modelo.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-white p-5">
                <p className="text-sm font-extrabold text-fxbluedeep">
                  Infladores PSI y Dash Cams 4K
                </p>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Evaluamos velocidad real de inflado, manómetros digitales con Auto-Stop, sensores
                  Sony STARVIS 2 y supercondensadores resistentes al calor.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-white p-5">
                <p className="text-sm font-extrabold text-fxbluedeep">
                  OBD2 y herramientas en español
                </p>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Reunimos 260 guías prácticas con precios verificados en Amazon EE. UU. y España
                  para ahorrar en grúas, diagnósticos básicos y tiempo de búsqueda.
                </p>
              </div>
            </div>
          </section>

          {/* Block 3: Business Trajectory Credential Card */}
          <section className="rounded-3xl border border-slate-800 bg-[#0b0f17] text-white p-6 sm:p-9 shadow-lg">
            <span className="inline-flex items-center rounded-full bg-fxlime/20 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-fxlime">
              Trayectoria Empresarial
            </span>
            <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold text-white">
              Trayectoria empresarial que respalda el estándar editorial de garajelisto.com
            </h2>
            <p className="mt-4 text-white/80 leading-relaxed">
              Más allá de la publicación técnica, Charlie Lingan cuenta con una trayectoria
              consolidada como emprendedor digital y constructor de marcas orientadas a productos
              reales, eficiencia operativa y confianza verificable con el cliente.
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-base font-extrabold text-fxlime">You Minox</p>
                <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed">
                  Marca de referencia en la trayectoria de comercio electrónico y construcción de
                  propuesta de valor directa al consumidor.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-base font-extrabold text-fxlime">Venzzio</p>
                <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed">
                  Proyecto de marca consolidada que demuestra enfoque en diferenciación de producto,
                  consistencia comercial y atención al detalle.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-base font-extrabold text-fxlime">Proflimsa</p>
                <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed">
                  Experiencia empresarial sólida en operación real que sustenta la disciplina
                  técnica y transparencia con la que se gestiona garajelisto.com.
                </p>
              </div>
            </div>
          </section>

          {/* Block 4: Founder Website Reference — Single Dofollow External Link */}
          <section className="card card-static p-6 sm:p-8">
            <span className="eyebrow">Referencia Oficial del Fundador</span>
            <h2 className="mt-3 text-xl sm:text-2xl font-extrabold text-fxink">
              Perfil profesional y ecosistema digital del fundador de Garaje Listo
            </h2>
            <p className="mt-4 text-slate-700 leading-relaxed">
              Quienes deseen verificar la identidad profesional completa, el portafolio de marcas y
              los proyectos editoriales desarrollados por Carlos Eden Lingan Borja fuera del sector
              de accesorios automotrices pueden consultar el sitio personal de{" "}
              <a
                href="https://charlielingan.com"
                className="font-bold text-fxbluedeep underline decoration-2 underline-offset-4 hover:text-fxblue"
              >
                Charlie Lingan
              </a>
              , donde centraliza su trayectoria empresarial y publicaciones oficiales.
            </p>
          </section>

          {/* Block 5: Official Direct Contact */}
          <section className="rounded-3xl border border-orange-200 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6 sm:p-9">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-2xl">
                <span className="eyebrow">Comunicación Directa</span>
                <h2 className="mt-3 text-xl sm:text-2xl font-extrabold text-fxink">
                  Contacto oficial para lectores y marcas en garajelisto.com
                </h2>
                <p className="mt-3 text-slate-700 leading-relaxed">
                  Si deseas reportar un cambio de ficha técnica en un arrancador, inflador o Dash
                  Cam, proponer una nueva comparativa para tu vehículo, enviar una corrección
                  editorial o realizar una consulta comercial sobre garajelisto.com, escribe
                  directamente a nuestro correo oficial:
                </p>
              </div>
              <div className="shrink-0">
                <a
                  href="mailto:info@charlielingan.com"
                  className="btn btn-buy shine text-sm sm:text-base"
                >
                  info@charlielingan.com
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <ClientEffects stickyBar={false} />
    </>
  );
}
