import { precios } from "@/data/precios";
import { orderMessage, whatsappLink } from "@/lib/site";

const pesos = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

export default function Precios() {
  return (
    <section id="precios" className="snap-section relative bg-white py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6 md:px-8">
        <div className="text-center" data-reveal>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-totto-red">Precios</span>
          <h2 className="mt-4 font-condensed text-[clamp(2.5rem,5vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-tight text-totto-dark">
            Lo que cuesta antojarte
          </h2>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-totto-red/10 bg-[#fbf7e6]" data-reveal>
          <table className="w-full text-left">
            <caption className="sr-only">Precios de Totto Gelato</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Presentación</th>
                <th scope="col">Precio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-totto-red/10">
              {precios.map((p) => (
                <tr key={p.nombre}>
                  <th scope="row" className="px-6 py-5 font-normal md:px-8">
                    <span className="block font-condensed text-2xl font-bold uppercase tracking-tight text-totto-dark md:text-3xl">
                      {p.nombre}
                    </span>
                    <span className="mt-1 block text-sm text-totto-dark/70">{p.detalle}</span>
                  </th>
                  <td className="px-6 py-5 text-right font-condensed text-2xl font-bold text-totto-red md:px-8 md:text-3xl">
                    {p.precio === null ? (
                      <span className="font-sans text-sm font-semibold text-totto-dark/60 md:text-base">Consultar en tienda</span>
                    ) : (
                      pesos.format(p.precio)
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex justify-center" data-reveal>
          <a
            href={whatsappLink(orderMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-[#690d0d] px-7 py-3.5 text-sm font-bold text-totto-cream shadow-lg transition-colors duration-300 hover:bg-[#520909]"
          >
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
