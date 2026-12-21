import { describe, expect, it } from "vitest";
import { canOrder, directOrderingAvailable, restaurantLocations } from "./locations";

describe("Nutrition Shake direct ordering release gate", () => {
  it("keeps direct ordering unavailable until merchant certification", () => {
    expect(restaurantLocations.length).toBeGreaterThan(0);
    expect(restaurantLocations.every((location) => !canOrder(location))).toBe(true);
    expect(directOrderingAvailable).toBe(false);
  });
});
