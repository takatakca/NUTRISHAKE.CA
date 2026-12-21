import { describe, expect, it } from "vitest";
import { locations, menuItems, offers } from "@/data/menu";
import { canOrder, restaurantLocations } from "@/config/locations";
import { menuRepository } from "@/lib/menu-repository";

const NDG = "loc-ndg-somerled";
const SAINT_LEONARD = "loc-saint-leonard";

describe("Nutrition Shake multi-location menu", () => {
  it("shows the brand catalogue at both kitchens but keeps Saint-Léonard reference-only", () => {
    const ndgItems = menuRepository
      .getItems(NDG)
      .map((item) => item.id)
      .sort();
    const saintLeonardItems = menuRepository
      .getItems(SAINT_LEONARD)
      .map((item) => item.id)
      .sort();
    const ndgMenu = menuRepository.getItems(NDG);
    const saintLeonardMenu = menuRepository.getItems(SAINT_LEONARD);

    expect(ndgItems.length).toBeGreaterThan(0);
    expect(saintLeonardItems).toEqual(ndgItems);
    expect(menuItems.every((item) => item.locationIds.includes(NDG))).toBe(true);
    expect(menuItems.every((item) => !item.locationIds.includes(SAINT_LEONARD))).toBe(true);
    expect(menuItems.every((item) => item.menuLocationIds?.includes(NDG))).toBe(true);
    expect(menuItems.every((item) => item.menuLocationIds?.includes(SAINT_LEONARD))).toBe(true);
    expect(ndgMenu.every((item) => item.displayOnly === false)).toBe(true);
    expect(saintLeonardMenu.every((item) => item.displayOnly === true)).toBe(true);
    expect(
      saintLeonardMenu.every((item) => item.price === null && item.compareAtPrice === null),
    ).toBe(true);
    expect(saintLeonardMenu.every((item) => (item.modifierGroups ?? []).length === 0)).toBe(true);
  });

  it("searches the Saint-Léonard reference menu without exposing NDG prices or options", () => {
    const results = menuRepository.search({
      query: "poulet",
      language: "fr",
      locationId: SAINT_LEONARD,
    });

    expect(results.items.length).toBeGreaterThan(0);
    expect(results.items.every((item) => item.displayOnly === true)).toBe(true);
    expect(results.items.every((item) => item.price === null)).toBe(true);
    expect(results.items.every((item) => (item.modifierGroups ?? []).length === 0)).toBe(true);
  });

  it("keeps the marketplace-only Saint-Léonard ordering handoff truthful", () => {
    const location = menuRepository.getLocation(SAINT_LEONARD);
    const restaurantLocation = restaurantLocations.find((item) => item.id === SAINT_LEONARD);

    expect(location).not.toBeNull();
    expect(location?.links.uberEatsUrl).toMatch(/^https:\/\/www\.ubereats\.com\//);
    expect(location?.links.doorDashUrl).toBeNull();
    expect(location?.links.directPickupUrl).toBeNull();
    expect(location?.links.directDeliveryUrl).toBeNull();
    expect(restaurantLocation).toBeDefined();
    expect(canOrder(restaurantLocation!)).toBe(false);
  });

  it("keeps direct checkout unavailable at both kitchens pending verified checkout", () => {
    const ndg = restaurantLocations.find((item) => item.id === NDG);
    const saintLeonard = restaurantLocations.find((item) => item.id === SAINT_LEONARD);

    expect(ndg).toBeDefined();
    expect(saintLeonard).toBeDefined();
    expect(canOrder(ndg!)).toBe(false);
    expect(canOrder(saintLeonard!)).toBe(false);
  });

  it("keeps the priced two-salad offer limited to the verified NDG kitchen", () => {
    expect(offers).toHaveLength(1);
    expect(offers[0]?.locationIds).toEqual([NDG]);
    expect(menuRepository.getOffers(NDG)).toHaveLength(1);
    expect(menuRepository.getOffers(SAINT_LEONARD)).toHaveLength(0);
  });

  it("does not publish Hochelaga while its operating status remains unresolved", () => {
    expect(locations.map((location) => location.id)).toEqual([NDG, SAINT_LEONARD]);
    expect(menuRepository.getLocation("loc-hochelaga")).toBeNull();
  });
});
