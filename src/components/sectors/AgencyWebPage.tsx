import Image from "next/image";
import Link from "next/link";
import type { Language } from "@/i18n/translations";
import { localePath } from "@/i18n/config";
import { SECTORS, SECTOR_SLUGS, sPath } from "@/content/sectors";
import { AGENCY_WEB, AGENCY_WEB_PRICE } from "@/content/solutions/inmobiliarias";
import { FaqSection } from "@/components/shared/FaqSection";
import { whatsappHref } from "@/lib/site";
import { DemoForm } from "./landing/DemoForm";

/** /soluciones/inmobiliarias: oferta de web + panel para agencias. Los leads entran como «demo» de inmobiliaria en Bridge. */
export function AgencyWebPage({ lang }: { lang: Language }) {
  const c = AGENCY_WEB[lang];
  const wa = whatsappHref(c.whatsappText);
  const price = new Intl.NumberFormat(lang === "en" ? "en-IE" : "es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(AGENCY_WEB_PRICE);
  const sector = SECTORS.inmobiliarias[lang];
  const formCopy = { ...sector, whatsappText: c.whatsappText, form: { ...sector.form, ...c.form } };
  const wrap = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8";
  const h2 = "text-3xl sm:text-4xl font-bold text-white";

  return (
    <main>
      <section className="relative pt-24 pb-16 sm:pt-32 lg:pt-40 lg:pb-20">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at top, rgba(6,182,212,.12) 0%, transparent 55%)" }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-4 sm:mb-6">{c.badge}</span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 sm:mb-6">{c.h1}</h1>
          <p className="text-base sm:text-xl text-white/60 leading-relaxed max-w-2xl mx-auto mb-6 sm:mb-8">{c.subtitle}</p>
          <p className="text-white mb-2">
            <span className="text-5xl font-bold">{price}</span>
            <span className="text-xl text-white/70">{c.perMonth}</span>
          </p>
          <p className="text-sm text-white/60 max-w-lg mx-auto mb-8">{c.priceNote}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#demo" className="px-7 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold hover:shadow-xl hover:shadow-cyan-500/30 transition-shadow">{c.ctaCall}</a>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="px-7 py-4 rounded-full border border-[#25D366]/50 text-[#25D366] font-semibold hover:bg-[#25D366]/10 transition-colors">{c.ctaWhatsapp}</a>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#030308]">
        <div className={wrap}>
          <div className="text-center mb-12">
            <h2 className={`${h2} mb-4`}>{c.examples.title}</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">{c.examples.text}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {c.examples.items.map((e) => (
              <a key={e.url} href={e.url} target="_blank" rel="noopener" className="group rounded-2xl overflow-hidden bg-white/[0.02] border border-white/10 hover:border-cyan-500/40 transition-colors">
                <Image src={e.image} alt={e.alt} width={1076} height={605} sizes="(min-width: 768px) 550px, 100vw" className="w-full h-auto" />
                <div className="p-6">
                  <h3 className="text-white font-semibold text-xl mb-2">{e.name}</h3>
                  <p className="text-white/60 leading-relaxed mb-4">{e.text}</p>
                  <span className="text-cyan-400 font-medium group-hover:underline underline-offset-4">{c.examples.visit}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className={wrap}>
          <h2 className={`${h2} text-center mb-12`}>{c.includes.title}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {c.includes.items.map((i) => (
              <div key={i.title} className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="text-white font-semibold text-lg mb-2">{i.title}</h3>
                <p className="text-white/60 leading-relaxed">{i.text}</p>
              </div>
            ))}
          </div>
          <p className="text-center mt-10">
            <Link href={sPath(lang, SECTOR_SLUGS.inmobiliarias)} className="text-cyan-400 font-medium hover:underline underline-offset-4">{c.includes.more}</Link>
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#030308]">
        <div className={wrap}>
          <h2 className={`${h2} text-center mb-14`}>{c.steps.title}</h2>
          <ol className="grid md:grid-cols-3 gap-8">
            {c.steps.items.map((s, i) => (
              <li key={s.title} className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/5">
                <span className="absolute -top-4 left-8 w-9 h-9 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-bold flex items-center justify-center">{i + 1}</span>
                <h3 className="text-white font-semibold text-xl mb-3 mt-2">{s.title}</h3>
                <p className="text-white/60 leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection title={c.faqTitle} items={c.faq} />

      <section className="py-16 lg:py-24 scroll-mt-20 bg-[#030308]" id="demo">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className={`${h2} mb-3`}>{c.form.title}</h2>
            <p className="text-white/60 text-lg">{c.form.subtitle}</p>
          </div>
          <DemoForm lang={lang} copy={formCopy} landing={localePath(lang, "/soluciones/inmobiliarias")} booking={c.booking} />
        </div>
      </section>
    </main>
  );
}
