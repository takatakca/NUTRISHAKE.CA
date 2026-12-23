import { expect, it, vi } from "vitest";
import { Route as CatalogRoute } from "@/routes/api/mobile/v1/catalog";
import { Route as PlaceRoute } from "@/routes/api/mobile/v1/orders/place";
import type { PlaceOrderInput } from "@/lib/orders/orders.functions";

const fixture = vi.hoisted(() => ({
  configured: vi.fn(() => true),
  nonce: vi.fn(),
  grant: vi.fn(),
  deviceScope: vi.fn(),
  readJson: vi.fn(),
  mobilePlace: vi.fn(),
  orderService: vi.fn(),
}));

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => {
    const builder = {
      inputValidator: () => builder,
      handler: (_rpc: unknown, implementation: unknown) => ({ __executeServer: implementation }),
    };
    return builder;
  },
}));
vi.mock("@/lib/security/order-access.server", () => ({
  checkoutBrowserNonce: fixture.nonce,
  grantOrderAccess: fixture.grant,
  orderAccessConfigured: fixture.configured,
}));
vi.mock("@/lib/integration/providers/clover/config.server", () => ({
  cloverCheckoutConfigured: fixture.configured,
}));
vi.mock("@/lib/payments/interac-config.server", () => ({
  interacRequestsEnabled: fixture.configured,
}));
vi.mock("@/lib/mobile/mobile-api.server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/mobile/mobile-api.server")>()),
  deviceScope: fixture.deviceScope,
  readJson: fixture.readJson,
}));
vi.mock("@/lib/mobile/mobile-orders.server", () => ({ mobilePlace: fixture.mobilePlace }));
vi.mock("@/lib/orders/order-service", () => {
  fixture.orderService();
  throw new Error("The order service should be unreachable for this catalogue");
});

type Handler = (context: { request: Request }) => Promise<Response>;

it("keeps the catalogue available and refuses direct orders before provider access", async () => {
  const { GET } = CatalogRoute.options.server?.handlers as unknown as { GET: Handler };
  const { POST } = PlaceRoute.options.server?.handlers as unknown as { POST: Handler };
  const request = (path: string) => new Request("https://nutrishake.ca" + path);
  const catalogue = await GET({ request: request("/api/mobile/v1/catalog") });
  expect(catalogue.status).toBe(200);
  expect(await catalogue.json()).toMatchObject({
    checkout: { onlineOrdering: false, card: false, interac: false },
  });

  const mobile = await POST({
    request: new Request("https://nutrishake.ca/api/mobile/v1/orders/place", { method: "POST" }),
  });
  expect(mobile.status).toBe(200);
  expect(await mobile.json()).toMatchObject({
    ok: false,
    order: null,
    token: null,
    error: { code: "provider_unavailable" },
  });

  const { placeOrder_createServerFn_handler: placeOrder } = await vi.importActual<{
    placeOrder_createServerFn_handler: (input: { data: PlaceOrderInput }) => Promise<unknown>;
  }>("@/lib/orders/orders.functions.ts?tss-serverfn-split");
  expect(await placeOrder({ data: {} as PlaceOrderInput })).toMatchObject({
    ok: false,
    order: null,
    error: { code: "provider_unavailable" },
  });

  for (const spy of Object.values(fixture)) expect(spy).not.toHaveBeenCalled();
});
