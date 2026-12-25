import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  type ErrorComponentProps,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { PPPProvider, usePPP } from "../context/ppp-store";
import { CustomerSessionProvider } from "../lib/customer/session";
import { AcquisitionPopup } from "../components/acquisition/acquisition-popup";
import { htmlLangFor } from "../i18n/types";
import { BrandProvider } from "../context/brand";
import { currentBrand, currentBrandId, currentIsPreview } from "../lib/brand/current";
import { brandMarkDataUrl } from "../components/brand/brand-mark";
import { brandSeo } from "../lib/brand/facts";
import type { Brand, BrandId } from "../config/brands";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

/** Brand colours over the Nutrition Shake theme (styles.css): buttons, focus ring, gradient words. */
function brandCss(brand: Brand): string {
  return (
    `:root{--primary:${brand.primary};--ring:${brand.primary};--accent:${brand.accent};` +
    `--gradient-flame:linear-gradient(100deg,${brand.accent},${brand.accent2});` +
    `--shadow-glow:0 0 0 1px ${brand.primary}59,0 18px 50px -18px ${brand.primary}99}`
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient; brandId?: BrandId }>()({
  // The domain picks the brand (src/config/brands.ts); every page reads it from the router context.
  beforeLoad: () => ({ brandId: currentBrandId() }),
  // Preview addresses (sslip.io, preview.<domain>, localhost) are never indexed.
  headers: () => (currentIsPreview() ? { "X-Robots-Tag": "noindex, nofollow" } : undefined),
  head: () => {
    return pppHead();
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function pppHead() {
  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Nutrition Shake NDG | Salades protéinées & breuvages" },
      {
        name: "description",
        content:
          "Order Nutrition Shake (Notre-Dame-de-Grâce) for pickup or delivery. Protein salads, a vegetarian sub, tacos and drinks.",
      },
      { name: "author", content: "Nutrition Shake" },
      { property: "og:title", content: "Nutrition Shake NDG | Salades protéinées & breuvages" },
      {
        property: "og:description",
        content:
          "Explore the Nutrition Shake menu and find our locations in Notre-Dame-de-Grâce and Saint-Léonard.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#0a0a0a" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-title", content: "Nutrition Shake NDG" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Barlow:wght@400;500;600;700;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/icons/nutrishake-512.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
  };
}

function RootShell({ children }: { children: ReactNode }) {
  // French first on the franchise domains (Québec); Nutrition Shake's site keeps English first.
  const { brandId } = Route.useRouteContext();
  return (
    <html lang={brandId && brandId !== "nutrishake" ? "fr-CA" : "en"} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function SkipToContent() {
  const { t } = usePPP();
  return (
    <button
      type="button"
      data-skip-content
      className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[999] focus:bg-white focus:p-4 focus:text-black"
      onClick={() => {
        const target = document.querySelector("main") ?? document.querySelector("h1");
        if (!(target instanceof HTMLElement)) return;
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start", behavior: "instant" });
      }}
    >
      {t("Skip to content", "Aller au contenu", "Saltar al contenido")}
    </button>
  );
}

function RootComponent() {
  const { queryClient, brandId } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <BrandProvider brandId={brandId ?? "nutrishake"}>
        <PPPProvider>
          <CustomerSessionProvider>
            <HtmlLangSync />
            <SkipToContent />
            {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
            <Outlet />
            {/* Nutrition Shake's own sign-up offer: only on Nutrition Shake's domain. */}
            {(brandId ?? "nutrishake") === "nutrishake" && <AcquisitionPopup />}
          </CustomerSessionProvider>
        </PPPProvider>
      </BrandProvider>
    </QueryClientProvider>
  );
}

/**
 * Keeps <html lang> in sync with the active app language. Runs client-side only
 * (after hydration) so SSR output stays deterministic ("en") and hydration-safe.
 */
function HtmlLangSync() {
  const { lang } = usePPP();

  useEffect(() => {
    document.documentElement.lang = htmlLangFor(lang);
    // Short cross-fade so switching language reads as one smooth change of copy
    // rather than a flicker. State (cart, location, account) is never touched.
    const root = document.documentElement;
    root.classList.add("lang-swap");
    const timer = window.setTimeout(() => root.classList.remove("lang-swap"), 260);
    return () => {
      window.clearTimeout(timer);
      root.classList.remove("lang-swap");
    };
  }, [lang]);

  return null;
}
