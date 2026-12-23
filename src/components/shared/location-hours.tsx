import type { RestaurantLocation } from "@/config/locations";
import { usePPP } from "@/context/ppp-store";

const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

/** The lifecycle alone does not say whether a kitchen is open at this moment. */
export function LocationHours({ store }: { store: RestaurantLocation }) {
  const { t } = usePPP();
  if (store.lifecycleStatus !== "open") return null;
  if (store.statusNote) return <>{store.statusNote}</>;
  const schedule = store.openingHours;
  const first = schedule?.["monday"]?.[0];
  if (
    !schedule ||
    !first ||
    store.specialHours?.length ||
    !days.every((day) => {
      const shifts = schedule[day];
      return (
        shifts?.length === 1 &&
        shifts[0]?.opens === first.opens &&
        shifts[0]?.closes === first.closes
      );
    })
  ) {
    return (
      <>{t("Call for hours", "Appelez pour les horaires", "Llame para consultar el horario")}</>
    );
  }
  const french = (value: string) => value.replace(/:00$/, " h").replace(":", " h ");
  return (
    <span data-weekly-hours>
      {t(
        `Daily, ${first.opens}–${first.closes}`,
        `Tous les jours, ${french(first.opens)} – ${french(first.closes)}`,
        `Todos los días, ${first.opens}–${first.closes}`,
      )}
    </span>
  );
}
