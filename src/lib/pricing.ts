import type { AppDefinition, PricingTier } from "@/content/types";

/** The paid tier of an app, if it has one. */
export function paidTierOf(app: AppDefinition): PricingTier | undefined {
  return app.pricing.find((tier) => tier.amountUsd > 0);
}

/**
 * Format a price for the given locale. USD keeps the historical whole-dollar
 * display (e.g. "$14"); EUR and GBP prices are shown to the cent, as the App
 * Store shows them ("19,99 €", "£19.99").
 */
export function formatUsd(
  amount: number,
  locale: string,
  currency: "USD" | "EUR" | "GBP" = "USD",
): string {
  const exact = currency !== "USD" && amount > 0;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    // "19,99 £" rather than "19,99 £GB" in French.
    ...(currency !== "USD" ? { currencyDisplay: "narrowSymbol" as const } : {}),
    minimumFractionDigits: exact ? 2 : 0,
    maximumFractionDigits: exact ? 2 : 0,
  }).format(amount);
}
