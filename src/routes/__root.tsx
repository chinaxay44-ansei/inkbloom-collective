import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/400-italic.css";
import "@fontsource/fraunces/500.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/jetbrains-mono/400.css";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import { InkIntro } from "../components/InkIntro";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="chapter-num">— Error 404</p>
        <h1 className="display mt-4 text-7xl">Lost in the bindery.</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          That page has been trimmed away. Let's find another spread.
        </p>
        <Link
          to="/"
          className="mono mt-8 inline-flex items-center gap-2 border border-foreground/40 px-5 py-3 text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-all"
        >
          Back to home →
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="chapter-num">— Something went wrong</p>
        <h1 className="display mt-4 text-4xl">This page didn't load.</h1>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="mono border border-foreground/40 px-5 py-3 text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-all"
          >
            Try again
          </button>
          <a
            href="/"
            className="mono border border-foreground/20 px-5 py-3 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground"
          >
            Go home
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
      { title: "Dream Colour — Custom book manufacturing for ambitious publishers" },
      {
        name: "description",
        content:
          "Dream Colour Printing engineers high-end children's, novelty, pop-up, and luxury books for the world's most imaginative publishers.",
      },
      { name: "author", content: "Dream Colour Printing" },
      { property: "og:site_name", content: "Dream Colour" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#0A0A0A" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Dream Colour Printing",
          url: "/",
          description:
            "Custom book manufacturing — children's, pop-up, novelty, luxury packaging, gift sets — for international publishers.",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Dongguan",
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
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <InkIntro />
      <SiteHeader />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <SiteFooter />
    </QueryClientProvider>
  );
}
