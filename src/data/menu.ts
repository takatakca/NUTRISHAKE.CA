import { BRANDS, brandDishIds, orderLinkUrl } from "@/config/brands";
import { cloverItemMap } from "@/config/clover-item-map";
import { pppBusiness } from "@/config/business";
import { externalPresence } from "@/config/external-presence";
import { generatedCategories, generatedItems } from "@/data/catalog.generated";
import { mostOrderedItemIds } from "@/data/collections.generated";
import { dishCopy } from "@/data/brand-copy";
import { withClover } from "@/data/clover/overlay";
import type { ModifierChoice, ModifierGroup } from "@/data/catalog-types";

export type { ModifierChoice, ModifierGroup };

export type { Lang } from "@/i18n/types";
export type OrderMode = "pickup" | "delivery";

export interface MenuCategory {
  id: string;
  slug: string;
  nameEn: string;
  nameFr: string;
  /** Optional Spanish name. Absent = the English name is shown. */
  nameEs?: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  aliasesEn: string[];
  aliasesFr: string[];
  /** Optional Spanish search aliases; trilingual synonyms also come from food-terms. */
  aliasesEs?: string[];
  image: string;
  sortOrder: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  nameEn: string;
  nameFr: string;
  /** Optional Spanish name. Absent = the English name is shown. */
  nameEs?: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  aliasesEn: string[];
  aliasesFr: string[];
  /** Optional Spanish search aliases; trilingual synonyms also come from food-terms. */
  aliasesEs?: string[];
  image: string;
  /** CAD. null when pricing is configured per location and not confirmed here. */
  price: number | null;
  /** Struck-through reference price when a configured promo is active. */
  compareAtPrice?: number | null;
  isAvailable: boolean;
  badges: Array<"popular" | "new" | "deal">;
  /** Locations allowed to accept this item through the order engine (strict server-side sales allow-list). */
  locationIds: string[];
  /** Optional locations where the item may be displayed for reference even when not orderable there. */
  menuLocationIds?: string[];
  /** A location-scoped view flag; never persist this as a server-side order entitlement. */
  displayOnly?: boolean;
  /** Clover's option groups for this item (min / max and option prices from Clover). */
  modifierGroups?: ModifierGroup[];
  /**
   * The Clover inventory item behind this site slot (`src/config/clover-item-map.ts`); null when the slot has
   * none, and then the item cannot be ordered online.
   */
  cloverItemId?: string | null;
}

export interface Offer {
  id: string;
  titleEn: string;
  titleFr: string;
  descriptionEn: string;
  descriptionFr: string;
  /** Optional Spanish description. Absent = the English description is shown. */
  descriptionEs?: string;
  image: string;
  price: number | null;
  compareAtPrice?: number | null;
  locationIds: string[];
  modes: OrderMode[];
  startsAt: string | null;
  endsAt: string | null;
}

export interface Location {
  id: string;
  slug: string;
  name: string;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  phone: string | null;
  /** null when hours are not confirmed for this location. */
  hours: string | null;
  services: string[];
  channels: Array<{ id: string; label: string; kind: "direct" | "marketplace" | "surplus" }>;
  status: "open" | "coming-soon";
  /**
   * Customer handoff destinations. Every value is per-location and configurable;
   * `null` means "not configured yet" and the UI hides the shortcut.
   */
  links: {
    directPickupUrl: string | null;
    directDeliveryUrl: string | null;
    uberEatsUrl: string | null;
    doorDashUrl: string | null;
    skipUrl: string | null;
    tooGoodToGoUrl: string | null;
    phoneOrderNumber: string | null;
  };
}

const NDG = "loc-ndg-somerled";
const SAINT_LEONARD = "loc-saint-leonard";
const saintLeonardKitchen = BRANDS[0]!.kitchens.find((kitchen) => kitchen.kitchen === "st-leonard");
const saintLeonardUber = saintLeonardKitchen?.orderLinks.find(
  (link) => link.platform === "ubereats" && link.live,
);
const saintLeonardUberUrl = saintLeonardUber ? orderLinkUrl(saintLeonardUber, "en") : null;

/** The menu is Nutrition Shake's own dishes only (the Clover items listed in src/config/brands.ts). */
const brandCloverIds = new Set(brandDishIds(BRANDS[0]!));
const brandSiteIds = new Set(
  cloverItemMap.filter((s) => brandCloverIds.has(s.clover)).map((s) => s.site),
);
const brandItems = generatedItems.filter((i) => brandSiteIds.has(i.id));
const brandCategoryIds = new Set(brandItems.map((i) => i.categoryId));

export const categories: MenuCategory[] = generatedCategories
  .filter((c) => brandCategoryIds.has(c.id))
  .map((c) => ({ ...c }));

/** Only the brand's configured items are offered, even when the shared catalog is larger. */
const popularSet = new Set(mostOrderedItemIds);

/**
 * Every site item carries its Clover item's real price, options, photo and availability (`withClover`); the
 * names, categories and placement stay the site's own.
 */
export const menuItems: MenuItem[] = brandItems.map((generated) => {
  const i = withClover(generated);
  return {
    ...i,
    ...dishCopy[i.id],
    badges: [
      ...(popularSet.has(i.id) ? (["popular"] as const) : []),
      ...(i.compareAtPrice ? (["deal"] as const) : []),
    ] as MenuItem["badges"],
    // NDG is the only kitchen with a verified Clover checkout. Saint-Léonard
    // may browse the brand catalogue, but its inventory, modifiers and prices
    // must be confirmed in its merchant account before direct sale is enabled.
    locationIds: [NDG],
    menuLocationIds: [NDG, SAINT_LEONARD],
  };
});

/** No invented offer: the only deal is a real Clover item (two protein salads + 2 breuvages). */
const TRIO_ID = "trio-18-deux-salades-proteinees-2-breuvages";
const trioItem = menuItems.find((i) => i.id === TRIO_ID);

export const offers: Offer[] = trioItem
  ? [
      {
        id: "off-trio-18",
        titleEn: "Two protein salads + 2 drinks",
        titleFr: "Deux salades protéinées + 2 breuvages",
        descriptionEn: "Two protein salads and two drinks, made to share.",
        descriptionFr: "Deux salades protéinées et deux breuvages, à partager.",
        price: trioItem.price,
        image: trioItem.image,
        compareAtPrice: null,
        locationIds: [NDG],
        modes: ["pickup", "delivery"],
        startsAt: null,
        endsAt: null,
      },
    ]
  : [];

export const locations: Location[] = [
  {
    id: NDG,
    slug: "notre-dame-de-grace",
    name: `Nutrition Shake ${pppBusiness.shortLocationName}`,
    address: pppBusiness.address.line1,
    city: pppBusiness.address.city,
    province: pppBusiness.address.province,
    postalCode: pppBusiness.address.postalCode,
    phone: pppBusiness.phone.display,
    hours: "11 h – 23 h",
    services: ["Pickup", "Delivery"],
    channels: [
      { id: "direct", label: "Nutrition Shake Direct", kind: "direct" },
      { id: "ubereats", label: "Uber Eats", kind: "marketplace" },
      { id: "doordash", label: "DoorDash", kind: "marketplace" },
    ],
    status: "open",
    links: {
      directPickupUrl: null,
      directDeliveryUrl: null,
      uberEatsUrl: externalPresence.ordering.uberEats,
      doorDashUrl: externalPresence.ordering.doorDash,
      skipUrl: externalPresence.ordering.skip,
      tooGoodToGoUrl: null,
      phoneOrderNumber: pppBusiness.phone.e164,
    },
  },
  {
    id: SAINT_LEONARD,
    slug: "saint-leonard",
    name: "Nutrition Shake Saint-Léonard",
    address: "5839 Rue Jean-Talon E",
    city: "Montréal",
    province: "QC",
    postalCode: "H1S 1M4",
    phone: pppBusiness.phone.display,
    hours: "11 h – 23 h",
    services: ["Pickup", "Marketplace delivery"],
    channels: [
      { id: "ubereats", label: "Uber Eats", kind: "marketplace" },
      { id: "phone", label: "Phone orders", kind: "direct" },
    ],
    status: "open",
    links: {
      directPickupUrl: null,
      directDeliveryUrl: null,
      uberEatsUrl: saintLeonardUberUrl,
      doorDashUrl: null,
      skipUrl: null,
      tooGoodToGoUrl: null,
      phoneOrderNumber: pppBusiness.phone.e164,
    },
  },
];


/** True when a product may appear in the browsing menu for this selected kitchen. */
export function isMenuVisibleAtLocation(item: MenuItem, locationId: string | null) {
  return !locationId || (item.menuLocationIds ?? item.locationIds).includes(locationId);
}

/**
 * Return a customer-facing menu view. A browse-only location receives no
 * price or Clover modifier data borrowed from another kitchen.
 */
export function menuItemForLocation(item: MenuItem, locationId: string | null): MenuItem {
  if (!locationId || item.locationIds.includes(locationId)) {
    return { ...item, displayOnly: false };
  }
  return {
    ...item,
    price: null,
    compareAtPrice: null,
    modifierGroups: [],
    displayOnly: true,
  };
}
export function categoryById(id: string) {
  return categories.find((c) => c.id === id);
}

export function itemsInCategory(categoryId: string) {
  return menuItems.filter((i) => i.categoryId === categoryId);
}
