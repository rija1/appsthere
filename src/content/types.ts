import type { Locale } from "@/i18n/routing";

/** A string translated into every supported locale. */
export type Localized = Record<Locale, string>;

/** Build a Localized value; keeps content files compact and readable. */
export function l(en: string, fr: string, zh: string): Localized {
  return { en, fr, zh };
}

/** Resolve a Localized value for the active locale. */
export function pick(text: Localized, locale: string): string {
  return text[locale as Locale] ?? text.en;
}

/**
 * Vector scenes rendered by `@/components/mockups`. Each scene is specific to
 * one app — `editor`/`models`/`export`/`dropzone` are PureScribe, `console`
 * and `units` are Stagebox Remote, `logbook` and `recency` are Pilote,
 * `dueboard` and `upkeep` are Serviced, `seaprogress` and `sealog` are
 * SeaTally, `dayyear` and `dayjournal` are DayLedger, `fundoverview` and `fundform` are Fundshore, `hoiriesteps` and
 * `hoiriedroits` are Hoirie, `giftdesk` and `giftclaim` are Gift Aid Desk — so the window title can be derived
 * from the scene alone.
 */
export type MockupScene =
  | "editor"
  | "models"
  | "export"
  | "dropzone"
  | "console"
  | "units"
  | "logbook"
  | "recency"
  | "dueboard"
  | "upkeep"
  | "seaprogress"
  | "sealog"
  | "dayyear"
  | "dayjournal"
  | "fundoverview"
  | "fundform"
  | "hoiriesteps"
  | "hoiriedroits"
  | "giftdesk"
  | "giftclaim";

export interface AppFeature {
  id: string;
  /** Name of a lucide icon rendered by `FeatureIcon`. */
  icon:
    | "zap"
    | "lock"
    | "cpu"
    | "languages"
    | "pencil"
    | "download"
    | "waves"
    | "shield"
    | "book"
    | "plane"
    | "moon"
    | "calendar"
    | "wrench"
    | "house";
  title: Localized;
  description: Localized;
}

export interface FeatureBlock {
  id: string;
  eyebrow: Localized;
  title: Localized;
  body: Localized;
  bullets: Localized[];
  scene: MockupScene;
}

export interface AppScreenshot {
  id: string;
  scene: MockupScene;
  title: Localized;
  description: Localized;
}

export interface FaqItem {
  id: string;
  question: Localized;
  answer: Localized;
}

export interface PricingTier {
  id: "free" | "pro";
  name: Localized;
  /** Display price (in `currency`, USD when omitted); 0 renders as "Free". */
  amountUsd: number;
  /**
   * Currency of `amountUsd` for an app sold in a single store territory
   * (Hoirie: France, EUR; Gift Aid Desk: United Kingdom, GBP). Omitted = USD.
   */
  currency?: "USD" | "EUR" | "GBP";
  billing: "one-time" | "free";
  description: Localized;
  features: Localized[];
  cta: "download" | "buy";
  highlighted: boolean;
}

export interface ChangelogEntry {
  version: string;
  /** ISO date, e.g. "2026-07-17". */
  date: string;
  title: Localized;
  changes: Localized[];
}

export interface Review {
  id: string;
  author: string;
  role: Localized;
  /** 1–5. */
  rating: number;
  quote: Localized;
}

export interface Requirement {
  id: string;
  label: Localized;
  value: Localized;
}

export interface AppDefinition {
  slug: string;
  /**
   * Nom de marque, traduisible : l'anglais dit « Pilot », le français
   * « Pilote ». Il doit correspondre au nom de la fiche App Store de la
   * même langue.
   */
  name: Localized;
  category: "productivity" | "media" | "utilities";
  tagline: Localized;
  shortDescription: Localized;
  longDescription: Localized;
  platforms: string[];
  version: string;
  releasedAt: string;
  updatedAt: string;
  status: "available" | "coming-soon";
  heroScene: MockupScene;
  /** The app's in-app-purchase product ID (must match the app's StoreKit config). */
  licenseProductID: string;
  /**
   * Legacy Paddle price ID from the direct-distribution era. All apps now
   * sell exclusively through the App Store, so this is never set for any
   * current app — kept only so `/api/paddle/webhook` (dormant, unused)
   * still type-checks. Safe to delete together with that route.
   */
  paddlePriceId?: string;
  /** Link to the app's App Store listing. Undefined until it clears App Review. */
  appStoreUrl?: string;
  features: AppFeature[];
  featureBlocks: FeatureBlock[];
  screenshots: AppScreenshot[];
  pricing: PricingTier[];
  faq: FaqItem[];
  requirements: Requirement[];
  changelog: ChangelogEntry[];
  reviews: Review[];
}

/**
 * Paragraphs and list items accept inline links written as
 * `[label](/apps/seatally)` (internal, locale-aware) or `[label](https://…)`.
 */
export interface BlogPostSection {
  heading?: Localized;
  paragraphs: Localized[];
  /** Optional bullet list rendered after the paragraphs. */
  list?: Localized[];
}

export interface BlogSource {
  label: string;
  url: string;
}

export interface BlogPost {
  slug: string;
  category: "updates" | "development" | "tips" | "ai" | "windows" | "guides";
  title: Localized;
  excerpt: Localized;
  publishedAt: string;
  readingMinutes: number;
  sections: BlogPostSection[];
  /**
   * Locales the post is written in. Omitted = every locale. Other locales
   * get a 404, no index entry, and no sitemap or hreflang alternate.
   */
  locales?: Locale[];
  /** Primary sources, listed at the end of the post. */
  sources?: BlogSource[];
  /** Slug of the app the post leads to; rendered as a closing card. */
  relatedApp?: string;
}

/**
 * Localized value for a post written in English and French only (see
 * `BlogPost.locales`); the zh slot repeats the English text and is never
 * rendered.
 */
export function enFr(en: string, fr: string): Localized {
  return { en, fr, zh: en };
}

export interface Testimonial {
  id: string;
  author: string;
  role: Localized;
  quote: Localized;
  rating: number;
}
