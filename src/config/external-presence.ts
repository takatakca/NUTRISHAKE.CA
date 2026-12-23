/**
 * Single customer-facing registry of every external Nutrition Shake destination.
 *
 * Canonical business truth (address / phone / brand) lives in
 * `src/config/business.ts`. Nothing here may override it: marketplaces and
 * directories are links, never authority.
 */

import { BRANDS, orderLinkUrl } from "@/config/brands";

const NDG_LINKS = BRANDS[0]!.kitchens.find((k) => k.kitchen === "ndg")!.orderLinks;
const UBER_NDG = NDG_LINKS.find((l) => l.platform === "ubereats")!;
const DOORDASH_NDG = NDG_LINKS.find((l) => l.platform === "doordash")!;

export type OrderingProvider = "direct" | "uber_eats" | "doordash" | "skip";
export type SocialProvider = "facebook" | "instagram" | "tiktok" | "x" | "google";

export interface OrderingChannelConfig {
  id: Exclude<OrderingProvider, "direct">;
  name: string;
  /** The restaurant's storefront on that marketplace — where an order is placed. */
  orderingUrl: string;
  /** That marketplace's own help/support destination — never the storefront. */
  supportUrl: string;
  /** Where a placed order can be tracked on that marketplace, if different from supportUrl. */
  trackingUrl: string;
  /** Local brand asset. null renders the branded-text fallback card. */
  logo: string | null;
  labelEn: string;
  labelFr: string;
}

export const orderingChannels: OrderingChannelConfig[] = [
  {
    id: "uber_eats",
    name: "Uber Eats",
    orderingUrl: orderLinkUrl(UBER_NDG, "en"),
    supportUrl: "https://help.uber.com/ubereats",
    trackingUrl: "https://www.ubereats.com/orders",
    logo: "/brands/uber-eats.svg",
    labelEn: "Order on Uber Eats",
    labelFr: "Commander sur Uber Eats",
  },
  {
    id: "doordash",
    name: "DoorDash",
    orderingUrl: orderLinkUrl(DOORDASH_NDG, "en"),
    supportUrl: "https://help.doordash.com/en-ca/consumers",
    trackingUrl: "https://www.doordash.com/orders/",
    logo: "/brands/doordash.svg",
    labelEn: "Order on DoorDash",
    labelFr: "Commander sur DoorDash",
  },
];

export const externalPresence = {
  ordering: {
    direct: null as string | null,
    uberEats: orderingChannels[0]!.orderingUrl,
    doorDash: orderingChannels[1]!.orderingUrl,
    skip: null as string | null,
  },
  /** No verified social account for Nutrition Shake yet: never reuse another brand's. */
  social: {
    facebook: null as string | null,
    facebookNdg: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
    x: null as string | null,
  },
  discovery: {
    google: null as string | null,
    birdeye: null as string | null,
    restoEnLigne: null as string | null,
  },
  legacy: {} as Record<string, string>,
};

/** Confirmed Nutrition Shake social profiles for structured data (none yet). */
export const currentBrandSameAs: string[] = [
  externalPresence.social.facebook,
  externalPresence.social.facebookNdg,
  externalPresence.social.instagram,
  externalPresence.social.tiktok,
  externalPresence.social.x,
].filter((u): u is string => !!u);
