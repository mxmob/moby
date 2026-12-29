import type { Metadata } from "next";
import type { Language } from "@/i18n/translations";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata, webPageLd, breadcrumbLd, serviceLd, faqLd } from "@/lib/seo";
import { AgencyWebPage } from "@/components/sectors/AgencyWebPage";
import { AGENCY_WEB } from "@/content/solutions/inmobiliarias";

// Next 15: params es una Promise
type Props = { params: Promise<{ lang: Language }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata((await params).lang, "inmobiliarias");
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  return (
    <>
      <JsonLd nodes={[webPageLd(lang, "inmobiliarias"), breadcrumbLd(lang, ["soluciones", "inmobiliarias"]), serviceLd(lang, "inmobiliarias", AGENCY_WEB[lang].includes.items.map((i) => i.title)), faqLd(AGENCY_WEB[lang].faq)]} />
      <AgencyWebPage lang={lang} />
    </>
  );
}
