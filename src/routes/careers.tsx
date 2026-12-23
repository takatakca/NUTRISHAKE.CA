import { InquiryForm } from "@/components/support/inquiry-form";
import { createFileRoute } from "@tanstack/react-router";
import { ChefHat, Truck, Users, Wrench } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { Reveal } from "@/components/motion/reveal";
import { usePPP } from "@/context/ppp-store";
import { saladeGyros as crew } from "@/data/brand-photos";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers & Job Inquiries | Nutrition Shake Montréal" },
      {
        name: "description",
        content:
          "Ask about possible kitchen, counter, delivery or management opportunities at Nutrition Shake's Montréal locations. Role areas shown are not confirmed vacancies.",
      },
      {
        property: "og:title",
        content: "Careers & Job Inquiries at Nutrition Shake",
      },
      {
        property: "og:description",
        content:
          "Ask about current hiring needs at Nutrition Shake in Montréal. The role areas shown are not confirmed vacancies.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: canonicalUrl("/careers") },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/careers") }],
  }),
  component: CareersPage,
});

const roles = [
  {
    icon: ChefHat,
    es: { t: "Cocina", d: "Preparación de ensaladas y sándwiches y trabajo en cocina." },
    en: { t: "Kitchen", d: "Line cooks and prep, salad and sub stations." },
    fr: { t: "Cuisine", d: "Cuisiniers et préparation, postes salades et sous-marins." },
  },
  {
    icon: Users,
    es: { t: "Atención al cliente", d: "Mostrador, pedidos por teléfono y atención en el local." },
    en: {
      t: "Counter / Guest Experience",
      d: "Front counter, phone orders and in-store guest experience.",
    },
    fr: {
      t: "Comptoir / Expérience client",
      d: "Comptoir, commandes téléphoniques et accueil en salle.",
    },
  },
  {
    icon: Truck,
    es: { t: "Reparto y operaciones", d: "Reparto y tareas diarias según la sucursal." },
    en: {
      t: "Delivery / Operations",
      d: "Where applicable — delivery and day-to-day store operations.",
    },
    fr: {
      t: "Livraison / Opérations",
      d: "Selon l'emplacement — livraison et opérations quotidiennes.",
    },
  },
  {
    icon: Wrench,
    es: { t: "Gerencia", d: "Coordinación de turnos y gestión de sucursales de Nutrition Shake." },
    en: {
      t: "Management",
      d: "Shift leads and store management across Nutrition Shake locations.",
    },
    fr: {
      t: "Gestion",
      d: "Chefs de quart et gestion de commerce dans les emplacements Nutrition Shake.",
    },
  },
];

function CareersPage() {
  const { t, lang } = usePPP();

  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="relative isolate overflow-hidden border-b border-border">
          <img
            src={crew}
            alt=""
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/60" />
          <Reveal className="relative mx-auto max-w-[70rem] px-3 py-14 sm:px-6 sm:py-20">
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Careers", "Carrières")}
            </p>
            <h1 className="mt-2 font-display text-5xl uppercase leading-[0.85] sm:text-8xl">
              {t("Work with Nutrition Shake", "Travaillez chez Nutrition Shake")}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
              {t(
                "This page describes role areas, not confirmed vacancies. Ask us about current openings at a specific location before applying.",
                "Cette page présente des domaines de travail, pas des postes vacants confirmés. Vérifiez les besoins actuels auprès de l’emplacement avant de postuler.",
              )}
            </p>
          </Reveal>
        </section>

        <section className="mx-auto max-w-[80rem] px-3 py-12 sm:px-6 lg:py-16">
          <Reveal>
            <h2 className="font-display text-3xl uppercase leading-none sm:text-4xl">
              {t("Areas of interest", "Domaines d’intérêt")}
            </h2>
          </Reveal>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground" role="note">
            {t(
              "Kitchen, counter, delivery and management are areas of interest only; no individual vacancy or schedule is advertised on this page.",
              "Cuisine, comptoir, livraison et gestion sont des domaines d’intérêt seulement; aucun poste précis ni horaire n’est affiché sur cette page.",
            )}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {roles.map((r, i) => {
              const c = r[lang];
              const Icon = r.icon;
              return (
                <Reveal
                  key={c.t}
                  delay={i * 70}
                  className="flex gap-3 border border-border bg-card p-5"
                >
                  <Icon className="h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-display text-xl uppercase leading-none">{c.t}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{c.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="border-y border-border bg-card/40">
          <div className="mx-auto max-w-[70rem] px-3 py-12 sm:px-6 lg:py-16">
            <Reveal className="max-w-2xl">
              <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
                {t("Life at Nutrition Shake", "La vie chez Nutrition Shake")}
              </p>
              <h2 className="mt-2 font-display text-4xl uppercase leading-[0.88] sm:text-6xl">
                {t("A restaurant team", "Une équipe de restaurant")}
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                {t(
                  "Nutrition Shake is a Montréal restaurant brand focused on protein salads and vegetarian dishes.",
                  "Nutrition Shake est une marque de restauration montréalaise axée sur les salades protéinées et les plats végétariens.",
                )}
              </p>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-[40rem] px-3 py-12 sm:px-6 lg:py-16">
          <Reveal>
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Employment inquiry", "Demande d’emploi")}
            </p>
            <h2 className="mt-2 font-display text-4xl uppercase leading-[0.88] sm:text-5xl">
              {t(
                "Ask about opportunities",
                "Renseignez-vous sur les possibilités",
                "Consulta las oportunidades",
              )}
            </h2>
          </Reveal>
          <InquiryForm roles={roles} />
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
