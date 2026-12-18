export interface OfferFeedbackTier {
  minAmount: number;
  label: string;
  badgeClass: string;
  emoji: string;
}

export interface PriceNegotiatorConfig {
  heading: string;
  badgeText: string;
  priceLabel: string;
  previousPrice: number;
  basePrice: number;
  minPrice: number;
  maxPrice: number;
  initialOffer: number;
  step: number;
  phoneNumber: string;
  quickPresets: number[];
  feedbackTiers: OfferFeedbackTier[];
  ctaLabel: string;
}
