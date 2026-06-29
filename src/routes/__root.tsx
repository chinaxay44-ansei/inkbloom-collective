import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource-variable/archivo/wdth.css";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useLocation,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useCallback, useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import {
  shouldForceSiteEntryLoader,
  shouldShowSiteEntryLoader,
  SITE_ENTRY_LOADER_SESSION_KEY,
} from "../lib/siteEntryLoader";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import { SiteEntryLoader } from "../components/SiteEntryLoader";
import { FluidDistortionOverlay } from "../components/FluidDistortionOverlay";
import { CONTACT } from "../data/dreamContent";
import { I18nProvider, useCopy } from "../lib/i18n";

function NotFoundComponent() {
  const copy = useCopy();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="chapter-num">{copy.notFound.eyebrow}</p>
        <h1 className="display mt-4 text-6xl">{copy.notFound.title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">{copy.notFound.body}</p>
        <Link
          to="/"
          className="mono mt-8 inline-flex items-center gap-2 border border-foreground/40 px-5 py-3 text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-all"
        >
          {copy.notFound.action}
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const copy = useCopy();
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="chapter-num">{copy.error.eyebrow}</p>
        <h1 className="display mt-4 text-4xl">{copy.error.title}</h1>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="mono border border-foreground/40 px-5 py-3 text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-all"
          >
            {copy.error.retry}
          </button>
          <a
            href="/"
            className="mono border border-foreground/20 px-5 py-3 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground"
          >
            {copy.error.home}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Dream Colour Printing — Custom children's book manufacturing" },
      {
        name: "description",
        content:
          "Dream Colour Printing manufactures children's books, board books, novelty formats, packaging and complex finishing for international publishing partners.",
      },
      { name: "author", content: "Dream Colour Printing" },
      { property: "og:site_name", content: "Dream Colour" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#0A0A0A" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Dream Colour Printing",
          url: "/",
          description:
            "Custom book manufacturing for children's books, board books, novelty formats, packaging and complex finishing.",
          address: {
            "@type": "PostalAddress",
            streetAddress: CONTACT.location,
            addressLocality: "Shenzhen",
            addressRegion: "Guangdong",
            addressCountry: "CN",
          },
          email: `mailto:${CONTACT.mailto}`,
          telephone: CONTACT.phone,
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <HeadContent />
      </head>
      <body className="bg-background text-foreground antialiased">
        <I18nProvider>{children}</I18nProvider>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useLocation();
  const [loaderState, setLoaderState] = useState<"active" | "complete">("active");
  const [contentVisible, setContentVisible] = useState(false);
  const shouldRenderFluid = location.pathname !== "/contact";

  useEffect(() => {
    let shouldShow = true;

    try {
      shouldShow =
        shouldForceSiteEntryLoader(window.location.search) ||
        shouldShowSiteEntryLoader(window.sessionStorage.getItem(SITE_ENTRY_LOADER_SESSION_KEY));
    } catch {
      shouldShow = true;
    }

    if (!shouldShow) {
      setLoaderState("complete");
      setContentVisible(true);
    }
  }, []);

  const revealContent = useCallback(() => {
    setContentVisible(true);
  }, []);

  const completeLoader = useCallback(() => {
    setLoaderState("complete");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {loaderState === "active" && (
        <SiteEntryLoader onRevealContent={revealContent} onExitComplete={completeLoader} />
      )}
      <SiteHeader />
      {loaderState === "complete" && contentVisible && shouldRenderFluid && (
        <FluidDistortionOverlay />
      )}
      <div
        className={`transition-opacity duration-1000 ease-out ${
          contentVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <main className="min-h-screen">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
