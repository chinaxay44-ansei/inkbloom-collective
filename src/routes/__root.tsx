import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource-variable/archivo/wdth.css";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import { ScrollRevealController } from "../components/ScrollRevealController";
import { CONTACT } from "../data/dreamContent";
import { I18nProvider, useCopy } from "../lib/i18n";
import { absoluteUrl } from "../lib/seo";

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
          className="mono mt-8 inline-flex items-center gap-2 border border-foreground/40 px-5 py-3 text-[13px] uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-all"
        >
          {copy.notFound.action}
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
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
            className="mono border border-foreground/40 px-5 py-3 text-[13px] uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-all"
          >
            {copy.error.retry}
          </button>
          <a
            href="/"
            className="mono border border-foreground/20 px-5 py-3 text-[13px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground"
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
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Dream Colour Printing",
          url: absoluteUrl("/"),
          description:
            "Custom book manufacturing for children's books, board books, novelty formats, packaging and complex finishing.",
          address: {
            "@type": "PostalAddress",
            streetAddress: CONTACT.location,
            addressLocality: "Shenzhen",
            addressRegion: "Guangdong",
            addressCountry: "CN",
          },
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
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const hideFooter = pathname === "/contact";
  return (
    <QueryClientProvider client={queryClient}>
      <SiteHeader />
      <ScrollRevealController enabled />
      <main className="min-h-screen">
        <Outlet />
      </main>
      {!hideFooter && <SiteFooter />}
    </QueryClientProvider>
  );
}
