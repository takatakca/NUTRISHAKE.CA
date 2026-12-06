/**
 * THE FRANCHISE BRANDS — one app, one Clover register, one menu, one checkout, one gift-card system.
 *
 * The domain a visitor opens picks the brand (`resolveBrandId`). A brand only changes the front of the site:
 * logo, name, colours, the home-page words, its own 10–12 dishes, its kitchen addresses and its store links on the
 * delivery apps. Everything else (menu, order, checkout, gift cards, account) is the shared Nutrition Shake system.
 *
 * Rules (owner's orders):
 * - Every brand is a real restaurant in its kitchen (NDG or Saint-Léonard). Never write "ghost", "virtual" or
 *   "delivery-only".
 * - Po Poulet NDG (DoorDash store 27982486) is never linked and never mentioned (the test refuses it).
 * - `dishes` are Clover item ids (`src/config/clover-item-map.ts`). The same lists are in the owner's
 *   `private/google/MENUS_PAR_MARQUE.md`, so the sites and the Google profiles show the same dishes.
 * - An order link is shown only when `live` is true (the store is visible on that app today).
 * - `phone: null` = the group's contact number (GROUP_PHONE) until each brand has its own number.
 */

export type BrandId = "nutrishake";

export type KitchenId = "ndg" | "st-leonard";

export type BrandIcon =
  | "egg"
  | "burger"
  | "crepe"
  | "pita"
  | "skewer"
  | "shake"
  | "cake"
  | "taco"
  | "pizza"
  | "cone"
  | "drumstick"
  | "cup"
  | "flame";

export type OrderLink =
  | { platform: "doordash"; store: string; live: boolean; note?: string }
  | { platform: "ubereats"; uuid: string; slug: string; live: boolean; note?: string }
  | { platform: "skip"; url: string; live: boolean; note?: string };

export interface Kitchen {
  id: KitchenId;
  labelEn: string;
  labelFr: string;
  area: string;
  street: string;
  city: string;
  region: string;
  postalCode: string;
  /**
   * Every day, 24-hour "HH:MM". `closes` before `opens` = after midnight. null = not approved by the owner yet:
   * never shown, never in schema.org or llms.txt (customers are told to call).
   */
  hours: { opens: string; closes: string } | null;
}

export interface BrandText {
  en: string;
  fr: string;
}

/**
 * A dish the brand sells that is not in Clover yet (so it cannot go in the site's cart). Shown with its real menu
 * price and "call us to order" until it is added to Clover
 * (private/menu/CLOVER_ADD_ITEMS.csv is the import file for the owner).
 */
export interface ExtraItem {
  id: string;
  nameFr: string;
  nameEn: string;
  /** One price, or one per size (e.g. petit / grand). CAD, before taxes. */
  sizes: Array<{ labelFr: string; labelEn: string; price: number }>;
  /** Category to create in Clover. */
  cloverCategory: string;
  /** Where the name and price come from. */
  source: string;
}

export interface BrandRail {
  title: BrandText;
  /** Clover item ids, in display order. */
  items: string[];
  /** Dishes not in Clover yet (shown after the Clover ones, never in the cart). */
  extras?: ExtraItem[];
}

export interface Brand {
  id: BrandId;
  /** Main host, without www (the canonical address). */
  domain: string;
  name: string;
  /** Other names the same restaurant is known by (schema.org alternateName). */
  alternateNames?: string[];
  icon: BrandIcon;
  /** Button colour (white text on it). */
  primary: string;
  /** Light colours for words and the gradient on the dark page. */
  accent: string;
  accent2: string;
  cuisine: { en: string[]; fr: string[] };
  /** Search words for its food (titles, meta, llms.txt, schema keywords), e.g. "shawarma et shish taouk". */
  seoDish: BrandText;
  /** Head term of the page title and H1 (private/marketing/KEYWORDS_MASTER.md §8–9), e.g. "shawarma". */
  titleHead: string;
  /** Its 15 best search words (KEYWORDS_MASTER §8; {G} = its neighbourhood), for schema.org and llms.txt. */
  keywords: string[];
  /** Home-page headline after the name, e.g. ["Craving a", "pita?"]. */
  hook: { en: [string, string]; fr: [string, string] };
  description: BrandText;
  about: { en: string[]; fr: string[] };
  menu: BrandRail[];
  /** Clover item ids shown in the hero composition (first three). */
  heroItems: string[];
  /** googleCid: the Google Maps place id (cid) of that kitchen's verified profile, for schema.org sameAs. */
  kitchens: Array<{ kitchen: KitchenId; orderLinks: OrderLink[]; googleCid?: string }>;
  phone: { display: string; e164: string } | null;
  email: string | null;
}

/**
 * The phone on the Google Business Profiles of the brands (same NAP everywhere), shown until each brand has its own
 * line. Google notes 2026-10-08: (450) 999-4999 on every profile except Café Bolon NDG and Gâteau Montréal NDG.
 */
export const GROUP_PHONE = { display: "(450) 999-4999", e164: "+14509994999" } as const;

/**
 * Clover Online Ordering page of the On2GO.ca merchant: the first "Commander" button of every brand that cooks at
 * NDG (pickup at Somerled). Saint-Léonard has no Clover ordering, so it is never shown for that kitchen alone.
 * Google agent, 2026-10-09 (private/google/ORDER_LINKS.md). The build variable VITE_CLOVER_ONLINE_ORDERING_URL
 * can replace it.
 */
export const CLOVER_ONLINE_ORDERING_URL: string | null =
  (import.meta.env?.["VITE_CLOVER_ONLINE_ORDERING_URL"] as string | undefined)?.trim() ||
  "https://www.clover.com/online-ordering/6280";

/**
 * Kitchen facts: canonical copy in the project fact sheet (restaurants/fact-sheet.md).
 * Nutrition Shake: NDG 6280 Av Somerled and Saint-Léonard 5839 Rue Jean-Talon E, 11:00–23:00 every day
 * (COMPANY-INFORMATION.md, master file). The 16:00–03:00 exception belongs to PPP NDG only, never to this brand.
 */
export const KITCHENS: Record<KitchenId, Kitchen> = {
  ndg: {
    id: "ndg",
    labelEn: "NDG",
    labelFr: "NDG",
    area: "Notre-Dame-de-Grâce",
    street: "6280 Av Somerled",
    city: "Montréal",
    region: "QC",
    postalCode: "H3X 2B6",
    hours: { opens: "11:00", closes: "23:00" },
  },
  "st-leonard": {
    id: "st-leonard",
    labelEn: "Saint-Léonard",
    labelFr: "Saint-Léonard",
    area: "Saint-Léonard",
    street: "5839 Rue Jean-Talon E",
    city: "Montréal",
    region: "QC",
    postalCode: "H1S 1M4",
    hours: { opens: "11:00", closes: "23:00" },
  },
};

const both = (
  ndg: OrderLink[],
  stLeonard: OrderLink[],
  google: { ndg?: string; stLeonard?: string } = {},
): Brand["kitchens"] => [
  { kitchen: "ndg", orderLinks: ndg, ...(google.ndg ? { googleCid: google.ndg } : {}) },
  {
    kitchen: "st-leonard",
    orderLinks: stLeonard,
    ...(google.stLeonard ? { googleCid: google.stLeonard } : {}),
  },
];

const KITCHENS_FR =
  "dans nos cuisines de Notre-Dame-de-Grâce (NDG) et de Saint-Léonard, à Montréal";
const KITCHENS_EN = "in our kitchens in Notre-Dame-de-Grâce (NDG) and Saint-Léonard, Montréal";

export const BRANDS: Brand[] = [
  {
    id: "nutrishake",
    domain: "nutrishake.ca",
    name: "Nutrition Shake",
    alternateNames: ["Nutri Shake"],
    icon: "shake",
    primary: "#0c6355",
    accent: "#6fe3c8",
    accent2: "#d4f57a",
    cuisine: {
      en: ["Protein salads", "Vegetarian", "Breuvages"],
      fr: ["Salades protéinées", "Végétarien", "Breuvages"],
    },
    titleHead: "salades protéinées",
    keywords: [
      "nutrition shake",
      "nutri shake",
      "shake protéiné ndg",
      "protein shake montreal",
      "protein shake near me",
      "salade protéinée",
      "salade poulet ndg",
      "salade césar",
      "salade steak",
      "repas protéiné",
      "repas végétarien ndg",
      "salade près de moi",
      "salade livraison ndg",
    ],
    seoDish: { fr: "salades protéinées et breuvages", en: "protein salads and breuvages" },
    hook: { en: ["Craving", "something fresh?"], fr: ["Envie de", "fraîcheur ?"] },
    description: {
      fr: `Nutrition Shake prépare des repas légers et protéinés : salades au poulet, au steak, au gyros, César et maison, le duo de salades protéinées, un sous-marin végétarien, des tacos aux haricots noirs et des breuvages, ${KITCHENS_FR}.`,
      en: `Nutrition Shake makes light, protein-rich meals: chicken, steak, gyros, Caesar and house salads, the two protein salads deal, a vegetarian sub, black bean tacos, plus breuvages, ${KITCHENS_EN}.`,
    },
    about: {
      fr: [
        "Salade au poulet, au steak, au gyros, César ou maison : de quoi manger frais, au dîner comme au souper. Le duo de salades protéinées se partage à deux.",
        "Côté végétarien : le sous-marin végétarien et les tacos aux haricots noirs. Pour boire : de l’eau ou un breuvage froid.",
      ],
      en: [
        "Chicken, steak, gyros, Caesar or house salad: fresh food for lunch or dinner. The two protein salads deal is made to share.",
        "Vegetarian: the vegetarian sub and black bean tacos. To drink: water or a cold drink.",
      ],
    },
    menu: [
      {
        title: { fr: "Salades protéinées", en: "Protein salads" },
        items: [
          "Q0RJH1DDQEEVY",
          "QE2Q885XFFT0A",
          "NTAAMAH1JP1YR",
          "QHACT24KE119P",
          "WRYSANG402512",
          "KHQHQGJ4A8RH8",
        ],
      },
      {
        title: { fr: "Végétarien et breuvages", en: "Vegetarian and drinks" },
        items: ["Z2T5680QW33EA", "9VT50FXQ4RFA6", "5187NBRCYT454", "NPJQXA39K0QNA"],
      },
    ],
    heroItems: ["Q0RJH1DDQEEVY", "QE2Q885XFFT0A", "NTAAMAH1JP1YR"],
    kitchens: both(
      [
        {
          platform: "ubereats",
          uuid: "58f2a0dd-a9da-5a27-a130-d858a52e18f9",
          slug: "nutri-shake-ndg",
          live: true,
        },
        { platform: "doordash", store: "27510307", live: true },
      ],
      [
        {
          platform: "ubereats",
          uuid: "8c0a69ee-1667-5aa7-a8e6-7fdb707095da",
          slug: "nutri-shake-hochelaga",
          live: true,
        },
        {
          platform: "doordash",
          store: "33596565",
          live: false,
          note: "temporarily deactivated (POS outage)",
        },
      ],
      { stLeonard: "17679975320192778617" },
    ),
    phone: null,
    email: null,
  },
];

export const DEFAULT_BRAND_ID: BrandId = "nutrishake";

const byId = new Map(BRANDS.map((b) => [b.id, b]));

export function getBrand(id: BrandId): Brand {
  return byId.get(id) ?? (byId.get(DEFAULT_BRAND_ID) as Brand);
}

/**
 * Host → brand. Accepts the brand host itself, `www.` and `preview.` in front of it, Coolify / sslip preview hosts
 * (`ooeuf-ca.31-220-96-134.sslip.io`: first label = the host with dashes) and local hosts (`ooeuf.localhost`,
 * `ooeuf-ca.localhost`). Anything else is Nutrition Shake.
 */
export function resolveBrandId(rawHost: string | null | undefined): BrandId {
  const host = (rawHost ?? "").trim().toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
  if (!host) return DEFAULT_BRAND_ID;

  const bare = host.replace(/^(www|preview)\./, "");
  const exact = BRANDS.find((b) => b.domain === bare);
  if (exact) return exact.id;

  const first = host.split(".")[0] ?? "";
  if (/\.(sslip|nip)\.io$/.test(host) || host.endsWith(".localhost")) {
    const dashed = BRANDS.find((b) => b.domain.replace(/\./g, "-") === first);
    if (dashed) return dashed.id;
    const named = BRANDS.find((b) => b.id === first);
    if (named) return named.id;
  }
  return DEFAULT_BRAND_ID;
}

/** True on preview hosts (never indexed by search engines). */
export function isPreviewHost(rawHost: string | null | undefined): boolean {
  const host = (rawHost ?? "").toLowerCase().replace(/:\d+$/, "");
  return (
    /\.(sslip|nip)\.io$/.test(host) ||
    host.startsWith("preview.") ||
    host.endsWith(".localhost") ||
    host === "localhost"
  );
}

export function brandOrigin(brand: Brand): string {
  return `https://${brand.domain}`;
}

export function brandPhone(brand: Brand): { display: string; e164: string } {
  return brand.phone ?? GROUP_PHONE;
}

export const PLATFORM_NAMES: Record<OrderLink["platform"], string> = {
  doordash: "DoorDash",
  ubereats: "Uber Eats",
  skip: "SkipTheDishes",
};

/** The store page on the delivery app, in the visitor's language. */
export function orderLinkUrl(link: OrderLink, lang: "en" | "fr" | "es"): string {
  if (link.platform === "doordash") {
    return `https://www.doordash.com/${lang === "fr" ? "fr-CA" : "en-CA"}/store/${link.store}/`;
  }
  if (link.platform === "ubereats") {
    const id = uuidToBase64Url(link.uuid);
    return `https://www.ubereats.com/${lang === "fr" ? "ca-fr" : "ca"}/store/${link.slug}/${id}`;
  }
  return link.url;
}

/** Uber Eats store pages use the store uuid as 16 bytes in base64url (no padding). */
export function uuidToBase64Url(uuid: string): string {
  const hex = uuid.replace(/-/g, "");
  if (!/^[0-9a-f]{32}$/i.test(hex)) throw new Error(`bad uuid ${uuid}`);
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  const bytes = (hex.match(/../g) ?? []).map((h) => parseInt(h, 16));
  const at = (i: number) => alphabet.charAt(i);
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const [a = 0, b = 0, c = 0] = bytes.slice(i, i + 3);
    const n = (a << 16) | (b << 8) | c;
    const left = bytes.length - i;
    out += at((n >> 18) & 63) + at((n >> 12) & 63);
    if (left > 1) out += at((n >> 6) & 63);
    if (left > 2) out += at(n & 63);
  }
  return out;
}

/**
 * Kitchens listed on the "all restaurants" page of a site. Po Poulet's domain lists only Saint-Léonard (Po Poulet
 * NDG is never shown or linked, owner's order).
 */
export function listKitchens(site: Brand): KitchenId[] {
  void site;
  return ["ndg", "st-leonard"];
}

/** The kitchen a site shows first: its own brand's first kitchen, if listed. */
export function defaultKitchen(site: Brand, wanted?: KitchenId): KitchenId {
  const options = listKitchens(site);
  if (wanted && options.includes(wanted)) return wanted;
  const own = site.kitchens.map((k) => k.kitchen).find((k) => options.includes(k));
  return own ?? options[0] ?? "ndg";
}

/** Live links of one kitchen. */
export function liveLinks(brand: Brand, kitchen: KitchenId): OrderLink[] {
  return brand.kitchens.find((k) => k.kitchen === kitchen)?.orderLinks.filter((l) => l.live) ?? [];
}

/** Every Clover id the brand shows (rails in order, no duplicates). */
export function brandDishIds(brand: Brand): string[] {
  return [...new Set(brand.menu.flatMap((r) => r.items))];
}

/** "16:30" → "16 h 30" (fr) / "4:30 PM" (en). */
export function formatTime(hhmm: string, lang: "en" | "fr" | "es"): string {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  if (lang === "fr") return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
  const suffix = h < 12 ? "AM" : "PM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** "11:00–23:00" style range, or null when the kitchen's hours are not approved yet. */
export function hoursRange(kitchen: Kitchen, lang: "en" | "fr" | "es"): string | null {
  if (!kitchen.hours) return null;
  const { opens, closes } = kitchen.hours;
  return lang === "fr"
    ? `${formatTime(opens, "fr")} – ${formatTime(closes, "fr")}`
    : `${formatTime(opens, "en")}–${formatTime(closes, "en")}`;
}

export function hoursText(kitchen: Kitchen, lang: "en" | "fr" | "es"): string {
  if (!kitchen.hours) return lang === "fr" ? "Heures : appelez-nous" : "Hours: please call us";
  const { opens, closes } = kitchen.hours;
  return lang === "fr"
    ? `Tous les jours, de ${formatTime(opens, "fr")} à ${formatTime(closes, "fr")}`
    : `Every day, ${formatTime(opens, "en")} to ${formatTime(closes, "en")}`;
}
