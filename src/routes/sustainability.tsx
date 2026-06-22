import { createFileRoute, Link } from "@tanstack/react-router";

import { CERTIFICATIONS, PROCESS_IMAGES, SMART_IDEAS } from "../data/dreamContent";

export const Route = createFileRoute("/sustainability")({
  head: () => ({
    meta: [
      { title: "Sustainability — Dream Colour Printing" },
      {
        name: "description",
        content:
          "Dream Colour Printing certifications and material substitution ideas, based on the public site and 2026 company deck.",
      },
      { property: "og:title", content: "Sustainability — Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "Certifications, recycling, material alternatives and project-specific documentation.",
      },
      { property: "og:url", content: "/sustainability" },
    ],
    links: [{ rel: "canonical", href: "/sustainability" }],
  }),
  component: SustainabilityPage,
});

function SustainabilityPage() {
  return (
    <>
      <section className="px-6 pt-36 pb-20 md:px-10 md:pt-52 md:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="chapter-num">Sustainability</p>
            <h1 className="display mt-6 text-[clamp(3rem,8vw,8rem)] leading-none">
              Certifications first. Claims second.
            </h1>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-foreground/72 md:col-span-3 md:col-start-10 md:self-end">
            The public site emphasizes environmental responsibility, quality systems, recycling and
            certified production. Project-specific proof should be confirmed at quotation.
          </p>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <p className="chapter-num">Certifications</p>
          <div className="mt-10 grid gap-px bg-border/40 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <p key={cert} className="bg-background p-6 text-xl text-foreground/86">
                {cert}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[520px] overflow-hidden">
            <img
              src={PROCESS_IMAGES.finishing}
              alt="Finishing and material reference samples"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="px-6 py-24 md:px-10 md:py-32">
            <p className="chapter-num">Material thinking</p>
            <h2 className="display mt-5 text-[clamp(2.25rem,5vw,4.75rem)] leading-none">
              Substitute where the design still works.
            </h2>
            <div className="mt-10 space-y-4">
              {SMART_IDEAS.map((idea) => (
                <p
                  key={idea}
                  className="border-l border-border/70 pl-4 text-sm leading-relaxed text-foreground/72"
                >
                  {idea}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="chapter-num">Production practices</p>
            <h2 className="display mt-5 text-[clamp(2.25rem,5vw,4.75rem)] leading-none">
              Keep the proof with the project.
            </h2>
          </div>
          <div className="space-y-5 md:col-span-6 md:col-start-7">
            <p className="border-t border-border/50 pt-5 text-lg leading-relaxed text-foreground/78">
              The old site lists ISO 9001:2015 and ISO 14001:2015, recycling of production
              leftovers, solar energy and continuous ink systems.
            </p>
            <p className="border-t border-border/50 pt-5 text-lg leading-relaxed text-foreground/78">
              For each title, confirm paper, finishing, packing and certification requirements
              before quoting.
            </p>
            <Link
              to="/contact"
              className="mono inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase"
            >
              Ask for documentation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
