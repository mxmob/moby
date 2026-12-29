"use client";

import { useEffect, useRef } from "react";
import { BOOKING_SCRIPT_URL, DEMO_BOOKING_KEY } from "@/lib/site";

export interface BookingCustomer {
  name: string;
  phone: string;
  email: string;
}

/** Calendario de Moby Booking. El script (sin cookies) solo se pide cuando se muestra. */
export function BookingWidget({ lang, customer }: { lang: string; customer: BookingCustomer | null }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const widget = document.createElement("moby-booking");
    widget.setAttribute("business", DEMO_BOOKING_KEY);
    widget.setAttribute("data-theme", "dark");
    widget.setAttribute("data-accent", "#06b6d4");
    widget.setAttribute("data-lang", lang);
    // Rellena los datos que ya escribió en el formulario (solo los campos vacíos)
    widget.addEventListener("moby-booking:step", (e) => {
      if (!customer || (e as CustomEvent<{ step: string }>).detail?.step !== "details") return;
      for (const [name, value] of Object.entries(customer)) {
        const input = widget.shadowRoot?.querySelector<HTMLInputElement>(`input[name="${name}"]`);
        if (!input || input.value) continue;
        input.value = value;
        input.dispatchEvent(new Event("input"));
      }
    });
    el.replaceChildren(widget);
    if (!document.querySelector(`script[src="${BOOKING_SCRIPT_URL}"]`)) {
      const s = document.createElement("script");
      s.src = BOOKING_SCRIPT_URL;
      s.async = true;
      document.body.appendChild(s);
    }
    // El mensaje sustituye al formulario: se lleva a la vista
    el.parentElement?.scrollIntoView({ block: "start", behavior: "smooth" });
    return () => el.replaceChildren();
  }, [lang, customer]);

  return <div ref={box} className="min-h-[420px]" />;
}
