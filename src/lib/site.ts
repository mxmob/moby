/** Configuración pública de la marca (canónicas, JSON-LD, contacto). */

/**
 * Dominio canónico. www.mobyapp.us sirve la misma web, pero canónicas, hreflang,
 * sitemap, OG y JSON-LD apuntan siempre aquí para evitar contenido duplicado.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mobyapp.eu").replace(/\/$/, "");
export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const SITE_NAME = "MobyApp";
export const EMAIL = "hello@mobyapp.eu";
/** Teléfono en formato internacional (E.164) */
export const PHONE = "+34673885283";
export const PHONE_DISPLAY = "+34 673 88 52 83";
/** Número de WhatsApp sin "+" ni espacios. Si se deja vacío, se ocultan los botones de WhatsApp. */
export const WHATSAPP = "34673885283";
export const whatsappHref = (text?: string) =>
  WHATSAPP ? `https://wa.me/${WHATSAPP}${text ? `?text=${encodeURIComponent(text)}` : ""}` : "";

/** Clave pública de Moby Booking (agenda de demos de MobyApp en Bridge). No da acceso a datos. */
export const DEMO_BOOKING_KEY = "bk_pDp1wUWMQn4pGi4F";
export const BOOKING_SCRIPT_URL = "https://booking.mobyapp.eu/v1/booking.js";

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-QDQC5G6GMP";
export const STORE_3D_URL = "https://3d.mobyapp.eu";
