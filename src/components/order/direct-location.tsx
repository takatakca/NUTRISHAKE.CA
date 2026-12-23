import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { canOrder, defaultLocation } from "@/config/locations";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";

/** A saved Saint-Léonard choice must never submit an order to NDG implicitly. */
export function DirectLocation({ children }: { children: ReactNode }) {
  const store = useSelectedRestaurantLocation();
  const { t, setSelectedLocationId } = usePPP();
  if (canOrder(store)) return children;
  const canChooseNdg = canOrder(defaultLocation);
  return (
    <main data-direct-unavailable className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="font-display text-4xl">{store.displayName}</h1>
      <p className="mt-3">{store.address}</p>
      <p className="my-6">
        {canChooseNdg
          ? t(
              "Direct checkout is unavailable at this address. Choose a local ordering option or switch to the NDG kitchen.",
              "La commande directe est indisponible à cette adresse. Consultez les options locales ou choisissez la cuisine de NDG.",
              "El pedido directo no está disponible en esta dirección. Consulta las opciones locales o elige la cocina de NDG.",
            )
          : t(
              "Direct checkout is unavailable. See the ordering options for this location.",
              "La commande directe est indisponible. Consultez les options de commande de cette succursale.",
              "El pedido directo no está disponible. Consulta las opciones de pedido de esta sucursal.",
            )}
      </p>
      <div className="flex flex-col gap-4">
        <Link
          to="/locations/$slug"
          params={{ slug: store.slug }}
          className="inline-flex min-h-11 items-center underline focus-ppp"
        >
          {t("Ordering options", "Options de commande", "Opciones de pedido")} ·{" "}
          {store.neighborhood}
        </Link>
        {canChooseNdg && (
          <button
            type="button"
            className="bg-primary p-4 text-primary-foreground focus-ppp"
            onClick={() => setSelectedLocationId(defaultLocation.id)}
          >
            {t("Choose NDG", "Choisir NDG", "Elegir NDG")} · {defaultLocation.address}
          </button>
        )}
        <Link to="/" className="min-h-11 underline focus-ppp">
          {t("Home", "Accueil", "Inicio")}
        </Link>
      </div>
    </main>
  );
}
