import { describe, expect, it } from "vitest";
import master from "../../../../reference/static-v3/data/catalogue.json";
import { cloverSnapshot, cloverSlotFor } from "@/data/clover/overlay";
import { menuItems } from "@/data/menu";
import { priceCloverCart } from "@/lib/integration/providers/clover/checkout";
import { siteGroupsFor } from "@/lib/integration/providers/clover/site-groups";
import { groupMin } from "@/lib/modifiers";

const taco = "9VT50FXQ4RFA6";
const amountGroup = "N3C7C0C4376MM";
const pack = "KCT7TDAPGYYB4";
const reference = (id: string) => master.items.find((i) => i.id === id)!;
const packCents = Math.round(
  100 * reference("tacos-haricots-noir").formats.find((f) => f.label === "Paquet de 3")!.pickup,
);

function priceTaco(choice: string, inventory = cloverSnapshot) {
  const groups = siteGroupsFor(inventory, taco);
  const selections: Record<string, string> = {};
  for (const g of groups) {
    if (groupMin(g))
      selections[g.id] = g.choices
        .slice(0, groupMin(g))
        .map((c) => c.id)
        .join(",");
  }
  selections[amountGroup] = choice;
  return priceCloverCart(
    [{ siteItemId: "tacos-haricots-noir", quantity: 1, notes: "", selections }],
    inventory,
    cloverSlotFor,
  );
}

describe("Nutrition Shake public selection vs master v3", () => {
  it("checks all ten base prices, descriptions and both translations", () => {
    expect(menuItems).toHaveLength(10);
    for (const item of menuItems) {
      const id = item.id === "sous-marin-vegetarienne" ? item.id + "-7" : item.id;
      expect(item.price, item.id).toBe(reference(id).price_pickup);
      for (const label of [
        item.nameFr,
        item.nameEn,
        item.nameEs,
        item.descriptionFr,
        item.descriptionEn,
        item.descriptionEs,
      ]) {
        expect(label?.trim(), item.id).toBeTruthy();
      }
    }
  });

  it("compares five large salads and the long sub with the master", () => {
    const items = menuItems.filter(
      (i) => i.id.startsWith("salade-") || i.id === "sous-marin-vegetarienne",
    );
    expect(items).toHaveLength(6);
    for (const item of items) {
      const sub = item.id === "sous-marin-vegetarienne";
      const expected = sub
        ? reference(item.id + "-14").price_pickup
        : reference(item.id).formats.find((f) => f.label === "Large")!.pickup;
      const choice = item
        .modifierGroups!.flatMap((g) => g.choices)
        .find((c) => (sub ? /^14 pouce/i.test(c.labelFr) : /^large$/i.test(c.labelFr)));
      expect(choice, item.id).toBeDefined();
      expect(Math.round(100 * (item.price! + choice!.priceDelta!)), item.id).toBe(
        Math.round(100 * expected),
      );
    }
  });

  it("keeps one taco, rejects the conflicting pack in the menu and in stale carts", () => {
    const snapshot = structuredClone(cloverSnapshot);
    snapshot.modifierGroups
      .find((g) => g.id === amountGroup)!
      .modifiers.find((m) => m.id === pack)!.price = 750;
    const choices = siteGroupsFor(snapshot, taco).find((g) => g.id === amountGroup)!.choices;
    expect(choices.map((c) => c.id)).toEqual(["1-tacos"]);
    expect(priceTaco("1-tacos", snapshot)).toMatchObject({ ok: true, subtotal: 389 });
    expect(priceTaco("3-tacos", snapshot)).toMatchObject({ ok: false, code: "menu_changed" });
  });

  it("only accepts the pack when the Clover total agrees with v3, without overriding the price", () => {
    const inventory = structuredClone(cloverSnapshot);
    const group = inventory.modifierGroups.find((g) => g.id === amountGroup)!;
    const option = group.modifiers.find((m) => m.id === pack)!;
    const base = inventory.items.find((i) => i.id === taco)!.price;
    option.price = packCents - base;
    expect(priceTaco("3-tacos", inventory)).toMatchObject({ ok: true, subtotal: packCents });
    option.price++;
    expect(priceTaco("3-tacos", inventory)).toMatchObject({ ok: false, code: "menu_changed" });
  });
});
