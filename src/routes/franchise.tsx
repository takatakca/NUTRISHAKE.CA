import { InquiryForm } from "@/components/support/inquiry-form";
import { createFileRoute } from "@tanstack/react-router";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { Reveal } from "@/components/motion/reveal";
import { usePPP } from "@/context/ppp-store";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/franchise")({
  head: () => ({
    meta: [
      { title: "Franchise Inquiries | Nutrition Shake Montréal" },
      {
        name: "description",
        content:
          "Ask Nutrition Shake about a preliminary franchise conversation. Availability, territories, fees and franchise terms are not published here.",
      },
      { name: "robots", content: "noindex,follow" },
      { property: "og:title", content: "Franchise Inquiries | Nutrition Shake" },
      {
        property: "og:description",
        content:
          "Preliminary franchise inquiries only. No availability or franchise terms are offered on this page.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:url", content: canonicalUrl("/franchise") },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/franchise") }],
  }),
  component: FranchisePage,
});

function FranchisePage() {
  const { t } = usePPP();

  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="border-b border-border bg-card/30">
          <Reveal className="mx-auto max-w-[70rem] px-3 py-14 sm:px-6 sm:py-20">
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Franchise inquiries", "Renseignements sur la franchise")}
            </p>
            <h1 className="mt-2 max-w-4xl font-display text-5xl uppercase leading-[0.9] sm:text-8xl">
              {t(
                "Ask about a possible franchise conversation",
                "Renseignez-vous sur une éventuelle discussion de franchise",
              )}
            </h1>
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
              {t(
                "Nutrition Shake is a restaurant brand in Montréal. This page accepts preliminary inquiries only; it does not advertise an active franchise offer.",
                "Nutrition Shake est une marque de restauration à Montréal. Cette page reçoit uniquement des demandes préliminaires; elle ne présente pas d’offre de franchise active.",
              )}
            </p>
          </Reveal>
        </section>

        <section className="mx-auto max-w-[70rem] px-3 py-10 sm:px-6 lg:py-14">
          <div className="max-w-3xl border border-border bg-card p-5 sm:p-7">
            <h2 className="font-display text-2xl uppercase">
              {t("Information not published", "Renseignements non publiés")}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              {t(
                "No franchise territories, availability, investment costs, fees, financial projections, operating guarantees or contract terms are published here. Any discussion requires separate review and written information. An inquiry is not an offer, reservation of territory or franchise agreement.",
                "Aucun territoire, disponibilité, coût d’investissement, frais, projection financière, garantie d’exploitation ou condition contractuelle de franchise n’est publié ici. Toute discussion exige une vérification distincte et des renseignements écrits. Une demande ne constitue ni une offre, ni une réservation de territoire, ni une convention de franchise.",
              )}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[40rem] px-3 py-10 sm:px-6 lg:py-14">
          <Reveal>
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Preliminary inquiry", "Demande préliminaire")}
            </p>
            <h2 className="mt-2 font-display text-4xl uppercase leading-[0.9] sm:text-5xl">
              {t(
                "Tell us what you would like to discuss",
                "Dites-nous ce que vous souhaitez discuter",
              )}
            </h2>
          </Reveal>
          <InquiryForm />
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
