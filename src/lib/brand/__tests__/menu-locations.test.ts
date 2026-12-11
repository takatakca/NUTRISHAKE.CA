import { describe, expect, it } from "vitest";
import { locations, menuItems, offers } from "@/data/menu";
import { canOrder, restaurantLocations } from "@/config/locations";
import { menuRepository } from "@/lib/menu-repository";

const NDG = "loc-ndg-somerled";
const SAINT_LEONARD = "loc-saint-leonard";

describe("Nutrition Shake multi-location menu", () => {
  it("publishes the same verified brand menu to NDG and Saint-Léonard", () => {
    const ndgItems = menuRepository
      .getItems(NDG)
      .map((item) => item.id)
      .sort();
    const saintLeonardItems = menuRepository
      .getItems(SAINT_LEONARD)
      .map((item) => item.id)
      .sort();

    expect(ndgItems.length).toBeGreaterThan(0);
    expect(saintLeonardItems).toEqual(ndgItems);
    expect(menuItems.every((item) => item.locationIds.includes(NDG))).toBe(true);
    expect(menuItems.every((item) => item.locationIds.includes(SAINT_LEONARD))).toBe(true);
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

  it("keeps direct checkout available only for the NDG kitchen", () => {
    const ndg = restaurantLocations.find((item) => item.id === NDG);
    const saintLeonard = restaurantLocations.find((item) => item.id === SAINT_LEONARD);

    expect(ndg).toBeDefined();
    expect(saintLeonard).toBeDefined();
    expect(canOrder(ndg!)).toBe(true);
    expect(canOrder(saintLeonard!)).toBe(false);
  });

  it("limits the configured two-salad offer to the two verified kitchens", () => {
    expect(offers).toHaveLength(1);
    expect(offers[0]?.locationIds).toEqual([NDG, SAINT_LEONARD]);
  });

  it("does not publish Hochelaga while its operating status remains unresolved", () => {
    expect(locations.map((location) => location.id)).toEqual([NDG, SAINT_LEONARD]);
    expect(menuRepository.getLocation("loc-hochelaga")).toBeNull();
  });
});
