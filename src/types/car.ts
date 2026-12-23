import type { QuickActionsConfig } from "./actions";
import type { FooterConfig } from "./footer";
import type { CarPhoto } from "./gallery";
import type { HeaderConfig } from "./header";
import type { HeroConfig } from "./hero";
import type { PriceNegotiatorConfig } from "./negotiator";
import type { CarSpecItem, SpecTabMeta } from "./specs";

export interface CarSeoMeta {
  title: string;
  description: string;
  ogImage: string;
  ogImageType: "image/jpeg" | "image/webp" | "image/png";
  imageAlt?: string;
  lastmod: string;
  priceColones: number;
  currency: "CRC" | "USD";
  make: string;
  model: string;
  year: number;
  bodyType: string;
  transmission: string;
  engine: string;
  locationCity: string;
}

export interface CarListing {
  slug: string;
  seo: CarSeoMeta;
  header: HeaderConfig;
  hero: HeroConfig;
  quickActions: QuickActionsConfig;
  gallery: CarPhoto[];
  photoZoomLevels?: readonly number[];
  specTabs: SpecTabMeta[];
  specs: CarSpecItem[];
  negotiator: PriceNegotiatorConfig;
  footer: FooterConfig;
}
