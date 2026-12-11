"use client";

import { useEffect, useState } from "react";
import { blackFriday } from "@/lib/content";

/**
 * True solo mientras dura la oferta de Black Friday. Se calcula en el navegador de cada
 * visitante, así que pasada la fecha `blackFriday.endsAt` el cartel y los precios con
 * descuento desaparecen solos, sin tener que volver a publicar la web.
 */
export function useBlackFridayActive(endsAt: string = blackFriday.endsAt) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    setActive(Date.now() < new Date(endsAt).getTime());
  }, [endsAt]);
  return active;
}

/** Link de compra: usa el link con descuento solo mientras dura Black Friday y después vuelve al normal. */
export function OfferLink({
  href,
  saleHref,
  endsAt,
  className,
  children,
}: {
  href: string;
  saleHref?: string;
  endsAt?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const active = useBlackFridayActive(endsAt);
  return (
    <a href={active && saleHref ? saleHref : href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

/** Cartelito de Black Friday: una franja bordó entre la portada y el resto de la página. */
export function BlackFridayBanner({ product }: { product: string }) {
  const active = useBlackFridayActive();
  if (!active) return null;

  return (
    <section className="w-full border-y-2 border-accent bg-brand text-white">
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-4 px-6 py-10 text-center md:px-8 md:py-12">
        <span className="inline-flex items-center rounded-sm bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-label text-ink">
          {blackFriday.badge}
        </span>
        <p className="font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold uppercase leading-none tracking-hero text-accent">
          {blackFriday.title}
        </p>
        <p className="max-w-2xl text-base font-semibold leading-relaxed md:text-xl">{product}</p>
        <p className="label text-white/80">{blackFriday.endLabel}</p>
      </div>
    </section>
  );
}

/** Precio de un plan: durante Black Friday muestra el precio anterior tachado y el nuevo. */
export function PlanPrice({
  price,
  salePrice,
  endsAt,
  badge,
}: {
  price: string;
  salePrice?: string;
  endsAt?: string;
  badge?: string;
}) {
  const active = useBlackFridayActive(endsAt);

  if (!active || !salePrice) {
    return <p className="mt-3 font-display text-4xl font-extrabold text-ink">{price}</p>;
  }

  return (
    <div className="mt-3">
      <p className="text-lg font-semibold text-ink/50 line-through">{price}</p>
      <p className="font-display text-4xl font-extrabold text-brand">{salePrice}</p>
      <span className="mt-2 inline-flex items-center rounded-sm bg-accent px-3 py-1 text-xs font-bold uppercase tracking-label text-ink">
        {badge ?? `${blackFriday.badge} · ${blackFriday.percent}% OFF`}
      </span>
    </div>
  );
}
