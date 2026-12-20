import { LocationHours } from "@/components/shared/location-hours";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP } from "@/context/ppp-store";
import { canOrder, comingSoonLocations, openLocations, pastLocations } from "@/config/locations";
import { canonicalUrl } from "@/config/site";
import shoppingCentres from "../../data/locations-72.public.json";

export const Route = createFileRoute("/locations/")({
  head: () => ({
    meta: [
      { title: "Nutrition Shake Locations | Montréal & Area" },
      {
        name: "description",
        content:
          "Every Nutrition Shake kitchen: Notre-Dame-de-Grâce (6280 Av. Somerled) and Saint-Léonard (5839 Rue Jean-Talon E), open daily 11 h–23 h.",
      },
      { property: "og:title", content: "Nutrition Shake Locations" },
      {
        property: "og:description",
        content:
          "Find an open Nutrition Shake, see what's coming soon, and read our location history.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/locations") },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/locations") }],
  }),
  component: LocationsPage,
});

function LocationsPage() {
  const { t } = usePPP();

  return (
    <div className="min-h-dvh bg-background pb-20 lg:pb-0">
      <PPPHeader />
      <main className="mx-auto max-w-[110rem] px-3 pt-24 sm:px-6 lg:pt-28">
        <h1 className="font-display text-5xl uppercase leading-[0.85] sm:text-7xl">
          {t("Our locations", "Nos emplacements")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          {t(
            `${openLocations.length} locations in Montréal. Choose one for pickup and delivery options.`,
            `${openLocations.length} restaurants à Montréal. Choisissez une adresse pour voir les options de cueillette et de livraison.`,
          )}
        </p>

        <Section
          title={t("Our locations", "Nos restaurants", "Nuestros restaurantes")}
          locations={openLocations}
          badgeClass="border-primary text-primary"
        />
        <Section
          title={t("Coming soon", "Bientôt ouvert")}
          locations={comingSoonLocations}
          badgeClass="border-accent text-accent"
        />
        <Section
          title={t("Past locations", "Anciens emplacements")}
          locations={pastLocations}
          badgeClass="border-border text-muted-foreground"
        />
        <section aria-labelledby="shopping-centres" className="mt-10">
          <h2 id="shopping-centres" className="font-display text-2xl uppercase leading-none">
            {t("Shopping centres", "Centres commerciaux", "Centros comerciales")}
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {shoppingCentres.centres.map((centre) => (
              <li key={centre.id} className="border border-border bg-card p-4">
                <h3 className="font-display text-xl uppercase leading-tight">{centre.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{centre.region}</p>
                <p className="mt-2 text-sm">
                  {centre.address}, {centre.city} ({centre.province}) {centre.postalCode}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            {t(
              `${shoppingCentres.pendingCount} more locations to be confirmed.`,
              `${shoppingCentres.pendingCount} autres emplacements à confirmer.`,
              `${shoppingCentres.pendingCount} ubicaciones más por confirmar.`,
            )}
          </p>
        </section>
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}

function Section({
  title,
  locations,
  badgeClass,
}: {
  title: string;
  locations: typeof openLocations;
  badgeClass: string;
}) {
  const { t } = usePPP();
  if (locations.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl uppercase leading-none">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((l) => (
          <li key={l.id} className="border border-border bg-card p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="font-display text-xl uppercase leading-tight">{l.neighborhood}</p>
              <span
                className={`shrink-0 border px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-widest ${badgeClass}`}
              >
                {l.lifecycleStatus === "open"
                  ? t("Hours", "Horaires", "Horario")
                  : l.lifecycleStatus === "coming_soon"
                    ? t("Coming soon", "Bientôt")
                    : t("Closed", "Fermé")}
              </span>
            </div>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {l.address}, {l.city} ({l.province})
              </span>
            </p>
            <p className="mt-2 text-sm">
              <LocationHours store={l} />
            </p>
            <Link
              to="/locations/$slug"
              params={{ slug: l.slug }}
              className="mt-3 inline-block border border-border px-4 py-2 text-xs font-bold uppercase tracking-widest focus-ppp hover:border-primary"
            >
              {canOrder(l)
                ? t("Order / details", "Commander / détails")
                : t("View details", "Voir les détails")}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
