import { useCopy } from "../lib/i18n";

const CONTACT_MAP_SRC = "/contact-map.png";

export function MapRevealWindow() {
  const copy = useCopy();

  return (
    <section className="map-reveal-window" aria-label={copy.aria.map}>
      <img
        src={CONTACT_MAP_SRC}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="map-reveal-fallback"
      />
      <div
        className="map-reveal-image"
        role="img"
        aria-label={copy.aria.mapImage}
        style={{ backgroundImage: `url(${CONTACT_MAP_SRC})` }}
      />
    </section>
  );
}
