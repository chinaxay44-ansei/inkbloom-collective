const CONTACT_MAP_SRC = "/contact-map.png";

export function MapRevealWindow() {
  return (
    <section className="map-reveal-window" aria-label="Dream Colour Guangdong map">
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
        aria-label="Satellite map near Dream Colour Printing in Dapeng, Shenzhen"
        style={{ backgroundImage: `url(${CONTACT_MAP_SRC})` }}
      />
    </section>
  );
}
