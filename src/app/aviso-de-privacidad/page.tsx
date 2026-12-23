import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteOpenGraph, whatsappLink } from "@/lib/site";

const title = "Aviso de privacidad | Totto Gelato";
const description =
  "Cómo Totto Gelato (Servicios Integrados Fercidsa, S. de R.L. de C.V.) trata los datos personales que nos compartes por WhatsApp o al pedir factura.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/aviso-de-privacidad" },
  openGraph: { ...siteOpenGraph, url: "/aviso-de-privacidad", title, description },
};

/** Date shown at the top. Update it whenever the text below changes. */
const updatedAt = "23 de diciembre de 2026";

const responsable = {
  razonSocial: "Servicios Integrados Fercidsa, S. de R.L. de C.V.",
  domicilio:
    "Av. San Borja 1405, Col. Vértiz Narvarte, Alcaldía Benito Juárez, C.P. 03600, Ciudad de México",
  whatsapp: "55 2890 6616",
};

const arcoMessage = "Hola, quiero hacer una solicitud sobre mis datos personales.";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-[#690d0d]/10 pt-8">
      <h2 className="font-condensed text-2xl font-bold uppercase tracking-tight text-[#690d0d] md:text-3xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-totto-dark/80">{children}</div>
    </section>
  );
}

function List({ items, className = "" }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((item, index) => (
        <li key={index} className="flex gap-3">
          <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-totto-red" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AvisoDePrivacidadPage() {
  return (
    <main className="relative flex-1 bg-[#fbf7e6] px-6 pb-24 pt-14 text-totto-dark md:px-8 md:pt-20">
      <div className="pointer-events-none absolute inset-0 bg-texture-waffle opacity-50" />

      <article className="relative mx-auto max-w-3xl">
        <header>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-totto-red">Legal</span>
          <h1 className="mt-3 font-condensed text-[clamp(2.75rem,7vw,4.5rem)] font-bold uppercase leading-[0.9] tracking-tight text-totto-dark">
            Aviso de privacidad
          </h1>
          <p className="mt-4 text-sm text-totto-dark/60">Última actualización: {updatedAt}</p>
        </header>

        <div className="mt-10 rounded-4xl border border-[#690d0d]/10 bg-[#fffdf6] p-6 shadow-sm md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#690d0d]">En corto</p>
          <List
            className="mt-4 text-totto-dark/80"
            items={[
              "Este sitio no tiene formularios ni cookies de publicidad o analítica.",
              "Solo tratamos los datos que tú nos das al escribirnos por WhatsApp o al pedir factura.",
              "Los usamos para atender tu pedido y facturar. No los vendemos.",
              "Puedes pedirnos verlos, corregirlos o borrarlos cuando quieras.",
            ]}
          />
        </div>

        <div className="mt-12 space-y-10">
          <Section title="Quién es responsable de tus datos">
            <p>
              <strong className="font-semibold text-totto-dark">{responsable.razonSocial}</strong>, que opera la
              heladería Totto Gelato, con domicilio en {responsable.domicilio}, es responsable del tratamiento de tus
              datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los
              Particulares.
            </p>
          </Section>

          <Section title="Qué datos recabamos">
            <List
              items={[
                <>
                  <strong className="font-semibold text-totto-dark">Si nos escribes por WhatsApp:</strong> tu nombre o
                  el que aparece en tu perfil, tu número de teléfono y lo que nos compartas sobre tu pedido.
                </>,
                <>
                  <strong className="font-semibold text-totto-dark">Si nos pides factura:</strong> tu RFC, nombre o
                  razón social, régimen fiscal, código postal y correo electrónico.
                </>,
              ]}
            />
            <p>No te pedimos datos personales sensibles.</p>
          </Section>

          <Section title="Para qué los usamos">
            <List
              items={[
                "Responder tus preguntas y atender tus pedidos.",
                "Emitir y enviarte tus facturas.",
                "Cumplir con nuestras obligaciones fiscales y legales.",
              ]}
            />
            <p>
              No usamos tus datos para nada más. Si algún día quisiéramos usarlos para otra cosa, como enviarte
              promociones, te pediremos tu permiso antes.
            </p>
          </Section>

          <Section title="Con quién los compartimos">
            <p>
              No vendemos ni rentamos tus datos. Solo los compartimos con proveedores que nos ayudan a operar, como el
              servicio de facturación electrónica, que los usan únicamente por nuestra cuenta, y con autoridades cuando
              la ley nos lo exige.
            </p>
          </Section>

          <Section title="Este sitio web">
            <List
              items={[
                "No tiene formularios ni usa cookies de publicidad o de analítica.",
                "Tu navegador guarda en tu equipo dos preferencias sin datos personales: si ya viste la animación de bienvenida y cuántas veces acariciaste a Totto. Puedes borrarlas desde la configuración de tu navegador.",
                "Nuestro proveedor de alojamiento puede registrar datos técnicos de la visita, como la dirección IP y el tipo de navegador, para mantener el sitio seguro y funcionando.",
                "El mapa de Google solo se carga si das clic para verlo. Los botones de WhatsApp e Instagram te llevan a esos servicios. Cada uno trata tus datos según su propio aviso de privacidad.",
              ]}
            />
          </Section>

          <Section title="Cuánto tiempo los guardamos">
            <p>
              Guardamos tus datos solo mientras los necesitamos para atenderte. Los datos de facturación los conservamos
              el tiempo que exigen las leyes fiscales.
            </p>
          </Section>

          <Section title="Tus derechos">
            <p>
              Puedes pedirnos acceder a tus datos, corregirlos, cancelarlos u oponerte a su uso (derechos ARCO), así como
              revocar tu consentimiento o limitar su uso. Para hacerlo, escríbenos por{" "}
              <a
                href={whatsappLink(arcoMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-totto-red underline decoration-totto-red/30 underline-offset-4 transition-colors hover:decoration-totto-red"
              >
                WhatsApp al {responsable.whatsapp}
              </a>{" "}
              o acude a nuestra tienda en {responsable.domicilio}.
            </p>
            <p>En tu solicitud incluye:</p>
            <List
              items={[
                "Tu nombre y un medio para responderte.",
                "Una identificación oficial, o la de tu representante y el documento que lo acredite.",
                "Qué datos son y qué quieres que hagamos con ellos.",
              ]}
            />
            <p>
              Te responderemos dentro de los plazos que marca la ley. Si consideras que no atendimos tu solicitud
              correctamente, puedes acudir a la autoridad en materia de protección de datos personales.
            </p>
          </Section>

          <Section title="Cambios a este aviso">
            <p>
              Si cambiamos este aviso, publicaremos la nueva versión en esta misma página con su fecha de actualización.
            </p>
          </Section>
        </div>
      </article>
    </main>
  );
}
