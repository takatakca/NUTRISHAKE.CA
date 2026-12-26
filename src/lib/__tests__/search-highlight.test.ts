import { describe, expect, it } from "vitest";
import { highlightParts } from "@/lib/search";

const marked = (label: string, terms: string[]) =>
  highlightParts(label, terms)
    .filter((p) => p.match)
    .map((p) => p.text);

describe("highlightParts", () => {
  it("marks the searched word after punctuation and repeated spaces", () => {
    const label = "Combo #1 — Shake fraise + 2 boules + garniture + café + Pepsi";
    expect(marked(label, ["pepsi"])).toEqual(["Pepsi"]);
  });

  it("marks accented text, composed or decomposed", () => {
    expect(marked("Pâté, épicé", ["epice"])).toEqual(["épicé"]);
    expect(marked("Pa\u0302te\u0301, frites".normalize("NFD"), ["frites"])).toEqual(["frites"]);
  });

  it("is not shifted by leading punctuation or emoji", () => {
    expect(marked("  « 🍓 Shake »", ["shake"])).toEqual(["Shake"]);
  });

  it("returns the whole label unchanged", () => {
    const label = "  « 🍓 Shake » — 2x Moyenne";
    expect(
      highlightParts(label, ["moyenne"])
        .map((p) => p.text)
        .join(""),
    ).toBe(label);
  });
});
