export interface HeroHighlightChip {
  id: string;
  label: string;
  accent?: boolean;
}

export interface HeroPriceStripConfig {
  label: string;
  previousPriceFormatted?: string;
  priceFormatted: string;
  ctaLabel: string;
  ctaHref: string;
  ctaAriaLabel?: string;
}

export interface HeroConfig {
  ariaLabel: string;
  statusBadge: string;
  titlePrefix: string;
  titleHighlight: string;
  highlights: HeroHighlightChip[];
  priceStrip: HeroPriceStripConfig;
}
