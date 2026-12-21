import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { OrderSheet } from "./order-sheet";

const state = vi.hoisted(() => ({
  viewed: "loc-ndg-somerled",
  saved: null as string | null,
  directFixture: false,
  buttons: [] as Array<{ children?: ReactNode; onClick?: () => void }>,
  setSelectedLocationId: vi.fn(),
  handoff: vi.fn(({ locationId }: { locationId: string | null }) => ({
    status: locationId === null ? "needs-location" : "ready",
  })),
  navigate: vi.fn(),
  openLocationSheet: vi.fn(),
}));

vi.mock("react/jsx-runtime", async (importOriginal) => {
  const runtime = await importOriginal<typeof import("react/jsx-runtime")>();
  const recordButton = (type: unknown, props: unknown) => {
    if (type === "button") state.buttons.push(props as (typeof state.buttons)[number]);
  };
  return {
    ...runtime,
    jsx: (...args: Parameters<typeof runtime.jsx>) => {
      recordButton(args[0], args[1]);
      return runtime.jsx(...args);
    },
    jsxs: (...args: Parameters<typeof runtime.jsxs>) => {
      recordButton(args[0], args[1]);
      return runtime.jsxs(...args);
    },
  };
});
vi.mock("react/jsx-dev-runtime", async (importOriginal) => {
  const runtime = await importOriginal<typeof import("react/jsx-dev-runtime")>();
  return {
    ...runtime,
    jsxDEV: (...args: Parameters<typeof runtime.jsxDEV>) => {
      if (args[0] === "button") state.buttons.push(args[1] as (typeof state.buttons)[number]);
      return runtime.jsxDEV(...args);
    },
  };
});
vi.mock("@tanstack/react-router", () => ({ useNavigate: () => state.navigate }));
vi.mock("@/components/order/delivery-address-sheet", () => ({
  DeliveryAddressSheet: () => null,
}));
vi.mock("@/context/brand", () => ({
  useBrand: () => ({ id: "nutrishake" }),
  useOrderingChannels: () => [],
}));
vi.mock("@/lib/order", () => ({ startOrder: state.handoff }));
vi.mock("@/context/ppp-store", async () => {
  const { restaurantLocations } = await import("@/config/locations");
  const { menuRepository } = await import("@/lib/menu-repository");
  return {
    usePPP: () => ({
      orderSheetOpen: true,
      mode: "pickup",
      lang: "en",
      locationId: state.saved,
      t: (english: string) => english,
      setMode: () => undefined,
      setSelectedLocationId: state.setSelectedLocationId,
      closeOrderSheet: () => undefined,
      openLocationSheet: state.openLocationSheet,
    }),
    useSelectedLocation: () => menuRepository.getLocation(state.saved),
    useSelectedRestaurantLocation: () => {
      const location = restaurantLocations.find((entry) => entry.id === state.viewed);
      if (state.directFixture && location?.id === "loc-ndg-somerled") {
        return { ...location, ordering: { ...location.ordering, direct: true } };
      }
      return location;
    },
  };
});

function renderSheet() {
  const html = renderToStaticMarkup(<OrderSheet />);
  const order = state.buttons.find((button) =>
    renderToStaticMarkup(<>{button.children}</>).includes("Order direct with Nutrition Shake"),
  );
  return { html, order };
}

describe("order sheet storefront context", () => {
  beforeEach(() => {
    state.buttons.length = 0;
    state.viewed = "loc-ndg-somerled";
    state.directFixture = false;
    vi.clearAllMocks();
  });

  it.each([null, "loc-saint-leonard"])(
    "hands off to the viewed NDG store even with saved location %s",
    (saved) => {
      state.saved = saved;
      state.directFixture = true;
      const { html, order } = renderSheet();
      expect(html).not.toContain("Nutrition Shake Saint-Léonard");
      expect(order?.onClick).toBeDefined();
      order?.onClick?.();
      expect(state.setSelectedLocationId).toHaveBeenCalledWith("loc-ndg-somerled");
      expect(state.handoff).toHaveBeenCalledWith({
        locationId: "loc-ndg-somerled",
        mode: "pickup",
        channel: "direct",
      });
      expect(state.navigate).toHaveBeenCalledWith({ to: "/order" });
      expect(state.openLocationSheet).not.toHaveBeenCalled();
    },
  );

  it("does not advertise direct ordering with the current NDG configuration", () => {
    state.saved = "loc-ndg-somerled";
    const { order } = renderSheet();
    expect(order).toBeUndefined();
    expect(state.handoff).not.toHaveBeenCalled();
  });

  it("keeps the viewed Saint-Léonard location reference-only when NDG was saved", () => {
    state.viewed = "loc-saint-leonard";
    state.saved = "loc-ndg-somerled";
    const { html, order } = renderSheet();
    expect(html).toContain("5839 Rue Jean-Talon E");
    expect(order).toBeUndefined();
    expect(state.handoff).not.toHaveBeenCalled();
  });
});
