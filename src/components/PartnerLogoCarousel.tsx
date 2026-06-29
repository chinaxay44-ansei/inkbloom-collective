import { useEffect, useState } from "react";

import { PARTNER_LOGOS } from "../data/dreamContent";
import { useCopy } from "../lib/i18n";

const VISIBLE_PARTNER_SLOTS = 6;
const PARTNER_ROTATION_MS = 2600;

type PartnerLogoCarouselProps = {
  className?: string;
};

export function PartnerLogoCarousel({ className = "" }: PartnerLogoCarouselProps) {
  const copy = useCopy();
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(PARTNER_LOGOS.length / VISIBLE_PARTNER_SLOTS);

  useEffect(() => {
    if (pageCount <= 1) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const timer = window.setInterval(() => {
      setPage((current) => (current + 1) % pageCount);
    }, PARTNER_ROTATION_MS);

    return () => window.clearInterval(timer);
  }, [pageCount]);

  const visiblePartners = Array.from({ length: VISIBLE_PARTNER_SLOTS }, (_, slot) => {
    const index = (page * VISIBLE_PARTNER_SLOTS + slot) % PARTNER_LOGOS.length;
    return PARTNER_LOGOS[index];
  });

  return (
    <div
      className={`fluid-reactive grid gap-px bg-border/40 sm:grid-cols-3 ${className}`}
      data-fluid-partners
      aria-label={copy.aria.partners}
    >
      {visiblePartners.map((partner, slot) => (
        <div
          key={`${slot}-${partner.name}`}
          className="fluid-reactive flex min-h-28 items-center justify-center overflow-hidden bg-white p-6"
        >
          <div
            key={`${page}-${slot}-${partner.name}`}
            className="partner-logo-slide flex h-16 w-full items-center justify-center"
          >
            <img
              src={partner.image}
              alt={partner.name}
              loading={page === 0 ? "eager" : "lazy"}
              className="max-h-14 max-w-40 object-contain"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
