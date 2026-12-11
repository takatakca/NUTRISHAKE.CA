import { useBrand } from "@/context/brand";

export type PPPLogoVariant = "header" | "footer" | "appIcon" | "promo" | "account";

const MARK_BOX: Record<PPPLogoVariant, string> = {
  header: "h-9 w-9 sm:h-10 sm:w-10",
  footer: "h-12 w-12",
  appIcon: "h-8 w-8",
  promo: "h-24 w-24 sm:h-32 sm:w-32",
  account: "h-14 w-14",
};

export function PPPLogo({
  variant = "header",
  className = "",
  withWordmark = false,
}: {
  variant?: PPPLogoVariant;
  className?: string;
  withWordmark?: boolean;
}) {
  const brand = useBrand();
  return (
    <span className="flex items-center gap-2">
      <img
        src="/brands/nutrition-shake.webp"
        width={192}
        height={192}
        alt={withWordmark ? "" : brand.name}
        className={`block shrink-0 rounded-lg object-contain ${MARK_BOX[variant]} ${className}`}
      />
      {withWordmark && (
        <span className="font-display text-lg uppercase leading-none tracking-wide">
          {brand.name}
        </span>
      )}
    </span>
  );
}
