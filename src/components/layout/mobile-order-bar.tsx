import { BadgePercent, CircleHelp, ShoppingBag, User, Utensils } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { backendEnabled } from "@/lib/customer/repositories";
import { canOrder } from "@/config/locations";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";

/**
 * The single app-quality bottom dock: Order, Menu, Offers, Account or Help.
 * Nothing else floats on mobile so ordering stays the dominant target.
 */
export function MobileOrderBar({ locationDetails = false }: { locationDetails?: boolean }) {
  const { mode, openOrderSheet, t } = usePPP();
  const store = useSelectedRestaurantLocation();
  const orderable = canOrder(store);
  const orderClassName =
    "press-tap flex min-h-11 min-w-[8.5rem] flex-col items-center justify-center gap-0.5 bg-primary px-4 py-2 text-primary-foreground focus-ppp";
  const orderContent = (
    <>
      <ShoppingBag className="h-4 w-4" />
      <span className="font-display text-base uppercase leading-none">
        {!orderable
          ? t("Options", "Options", "Opciones")
          : mode === "pickup"
            ? t("Order pickup", "Cueillette", "Recoger")
            : t("Order delivery", "Livraison", "Entrega")}
      </span>
    </>
  );

  const tabs = [
    { to: "/menu", label: t("Menu", "Menu", "Menú"), icon: Utensils },
    { to: "/offers", label: t("Offers", "Offres", "Ofertas"), icon: BadgePercent },
    backendEnabled
      ? { to: "/account", label: t("Account", "Compte", "Cuenta"), icon: User }
      : { to: "/help", label: t("Help", "Aide", "Ayuda"), icon: CircleHelp },
  ] as const;

  return (
    <nav
      aria-label={t("Primary", "Principal", "Principal")}
      className="fixed inset-x-0 bottom-0 z-[55] border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <div className="flex items-stretch">
        {locationDetails ? (
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={openOrderSheet}
            className={orderClassName}
          >
            {orderContent}
          </button>
        ) : (
          <Link
            {...(orderable
              ? { to: "/order" as const }
              : { to: "/locations/$slug" as const, params: { slug: store.slug } })}
            className={orderClassName}
          >
            {orderContent}
          </Link>
        )}
        {tabs.map((tab) => (
          <Link
            key={tab.to}
            to={tab.to}
            activeProps={{ className: "text-foreground" }}
            className="flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 py-2 min-w-0 text-[0.6rem] font-bold uppercase tracking-normal sm:tracking-widest text-muted-foreground focus-ppp"
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
