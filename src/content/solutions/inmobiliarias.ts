import type { Language } from "@/i18n/translations";

/**
 * /soluciones/inmobiliarias — oferta «web + panel» para agencias (destino de anuncios y QR).
 * Misma regla que las landings de sector: solo se afirma lo que existe hoy, sin cifras ni testimonios inventados.
 */

/** Cuota mensual sin IVA. El alta (390 €) y la oferta de lanzamiento están en los textos de abajo, en `sectors/inmobiliarias.ts` y en `seo.ts`. */
export const AGENCY_WEB_PRICE = 99;

interface AgencyWebCopy {
  badge: string;
  h1: string;
  subtitle: string;
  perMonth: string;
  priceNote: string;
  ctaCall: string;
  ctaWhatsapp: string;
  whatsappText: string;
  examples: { title: string; text: string; visit: string; items: { name: string; url: string; image: string; alt: string; text: string }[] };
  includes: { title: string; items: { title: string; text: string }[]; more: string };
  steps: { title: string; items: { title: string; text: string }[] };
  faqTitle: string;
  faq: [string, string][];
  form: { title: string; subtitle: string };
  /** Calendario que aparece al enviar el formulario */
  booking: { title: string; text: string };
}

export const AGENCY_WEB: Record<Language, AgencyWebCopy> = {
  es: {
    badge: "🏠 Para agencias inmobiliarias",
    h1: "La web de tu inmobiliaria, con tus inmuebles siempre al día",
    subtitle: "Una web con tu marca y un panel para gestionar propiedades y compradores. Cambias un inmueble en el panel y se actualiza en la web.",
    perMonth: "/mes + IVA",
    priceNote: "Precio de lanzamiento para las 10 primeras inmobiliarias, sin permanencia. Alta única: 390 € + IVA, con la web montada y tu cartera cargada.",
    ctaCall: "Quiero que me llaméis",
    ctaWhatsapp: "Escríbenos por WhatsApp",
    whatsappText: "Hola, tengo una inmobiliaria y me interesa la web por 99 €/mes.",
    examples: {
      title: "Míralas funcionando",
      text: "Dos inmobiliarias con web hecha por MobyApp. Entra, busca un inmueble y abre una ficha.",
      visit: "Ver la web",
      items: [
        { name: "Irònic Real Estate", url: "https://www.ironic.es", image: "/images/web-ironic.webp", alt: "Portada de la web de Irònic Real Estate", text: "Barcelona y Costa Brava. Propiedades, traspasos y negocios, en español, catalán e inglés." },
        { name: "Positiv House", url: "https://www.positivhouse.com", image: "/images/web-positivhouse.webp", alt: "Portada de la web de Positiv House con su buscador de propiedades", text: "Costa Blanca. Miles de propiedades con buscador por ubicación, precio, habitaciones y baños." },
      ],
    },
    includes: {
      title: "Qué incluye",
      items: [
        { title: "Web con tu marca", text: "Buscador, ficha de cada inmueble con fotos y contacto directo." },
        { title: "Panel de propiedades", text: "Das de alta o cambias un inmueble una vez y se publica en tu web." },
        { title: "CRM de compradores", text: "Los formularios de la web entran solos, con el inmueble de origen." },
        { title: "Dossier PDF", text: "De cada propiedad, con enlace para compartir por WhatsApp o email." },
        { title: "Documentos prerrellenados", text: "Hoja de visita, encargo u oferta desde la ficha, para revisar antes de firmar." },
        { title: "Montaje incluido en el alta", text: "Montamos la web con tu marca y cargamos tu cartera para que empieces con todo listo." },
      ],
      more: "Ver el panel en detalle",
    },
    steps: {
      title: "Cómo funciona",
      items: [
        { title: "Te llamamos", text: "Nos cuentas cómo trabajas y te enseñamos una inmobiliaria de demostración." },
        { title: "Montamos tu web", text: "Con tu marca, tus textos y tu cartera de inmuebles." },
        { title: "La llevas tú", text: "Gestionas inmuebles y contactos desde el panel, sin depender de nadie." },
      ],
    },
    faqTitle: "Preguntas frecuentes",
    faq: [
      ["¿Qué pago exactamente?", "Un alta única de 390 € + IVA, que incluye montar la web y cargar tu cartera, y 99 €/mes + IVA por la web y el panel. Es el precio de lanzamiento para las 10 primeras inmobiliarias."],
      ["¿Incluye las redes sociales?", "No. El planificador de redes es opcional y se contrata aparte."],
      ["¿Hay permanencia?", "No. Cancelas cuando quieras."],
      ["Ya tengo web, ¿me sirve?", "Sí. Podemos hacerte una nueva o conectar el panel a la que ya tienes mediante nuestra API."],
      ["¿Podéis importar mis inmuebles?", "Si tu programa actual exporta un feed XML, lo revisamos antes de empezar y te decimos qué se puede importar."],
    ],
    form: { title: "¿Tienes una inmobiliaria? Te llamamos", subtitle: "Déjanos tus datos y te enseñamos cómo quedaría la tuya. Es un servicio para agencias: aquí no vendemos ni alquilamos viviendas." },
    booking: { title: "Ya tenemos tus datos. Elige cuándo te llamamos", text: "Son 20 minutos por teléfono. Si ninguna hora te va bien, te escribimos nosotros." },
  },
  en: {
    badge: "🏠 For real estate agencies",
    h1: "Your agency’s website, with listings that stay up to date",
    subtitle: "A website with your branding and a dashboard to manage properties and buyers. Change a listing in the dashboard and the website updates.",
    perMonth: "/month + VAT",
    priceNote: "Launch price for the first 10 agencies, no lock-in. One-off setup: €390 + VAT, with your website built and your listings loaded.",
    ctaCall: "Call me back",
    ctaWhatsapp: "Message us on WhatsApp",
    whatsappText: "Hi, I run a real estate agency and I’m interested in the €99/month website.",
    examples: {
      title: "See them live",
      text: "Two agencies with a website built by MobyApp. Go in, search for a property and open a listing.",
      visit: "Visit website",
      items: [
        { name: "Irònic Real Estate", url: "https://www.ironic.es", image: "/images/web-ironic.webp", alt: "Irònic Real Estate website home page", text: "Barcelona and Costa Brava. Properties, business transfers and businesses, in Spanish, Catalan and English." },
        { name: "Positiv House", url: "https://www.positivhouse.com", image: "/images/web-positivhouse.webp", alt: "Positiv House website home page with its property search", text: "Costa Blanca. Thousands of properties, searchable by location, price, bedrooms and bathrooms." },
      ],
    },
    includes: {
      title: "What’s included",
      items: [
        { title: "Website with your branding", text: "Search, a page for every listing with photos, and direct contact." },
        { title: "Property dashboard", text: "Add or change a listing once and it is published on your website." },
        { title: "Buyer CRM", text: "Website enquiries come in automatically, with the property attached." },
        { title: "PDF dossier", text: "For every property, with a link to share by WhatsApp or email." },
        { title: "Pre-filled documents", text: "Viewing sheets, mandates or offers from the listing, to review before signing." },
        { title: "Build included in setup", text: "We build the website with your branding and load your listings, so you start with everything ready." },
      ],
      more: "See the dashboard in detail",
    },
    steps: {
      title: "How it works",
      items: [
        { title: "We call you", text: "Tell us how you work and we’ll show you a demo agency." },
        { title: "We build your website", text: "With your branding, your copy and your listings." },
        { title: "You run it", text: "Manage listings and contacts from the dashboard, on your own." },
      ],
    },
    faqTitle: "Frequently asked questions",
    faq: [
      ["What exactly do I pay?", "A one-off setup fee of €390 + VAT, which covers building the website and loading your listings, plus €99/month + VAT for the website and dashboard. This is the launch price for the first 10 agencies."],
      ["Is social media included?", "No. The social media planner is optional and billed separately."],
      ["Is there a lock-in period?", "No. Cancel whenever you like."],
      ["I already have a website. Does it work for me?", "Yes. We can build a new one or connect the dashboard to your current site through our API."],
      ["Can you import my listings?", "If your current software exports an XML feed, we’ll review it before we start and tell you what can be imported."],
    ],
    form: { title: "Do you run an agency? We’ll call you", subtitle: "Leave your details and we’ll show you how yours could look. This service is for agencies: we don’t sell or rent homes here." },
    booking: { title: "We’ve got your details. Pick a time for the call", text: "It takes 20 minutes by phone. If no time works for you, we’ll get in touch." },
  },
};
