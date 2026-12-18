import type {
  OfferFeedbackTier,
  PriceNegotiatorConfig,
} from "../types/negotiator";

export const DEFAULT_FEEDBACK_TIERS: OfferFeedbackTier[] = [
  {
    minAmount: 3600000,
    label: "🔥 ¡Perfecto, trato cerrado al instante, hablemos!",
    badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    emoji: "🤝",
  },
  {
    minAmount: 3400000,
    label: "⚡ Muy buena oferta — ¡Hablemos hoy mismo para cerrar!",
    badgeClass: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    emoji: "💬",
  },
  {
    minAmount: 3200000,
    label: "🤔 Oferta considerable, si es pago de contado rápido.",
    badgeClass: "bg-orange-500/20 text-orange-300 border-orange-500/30",
    emoji: "⏱️",
  },
  {
    minAmount: 0,
    label: "😬 Un poco bajo para lo que incluye, pero hablémoslo.",
    badgeClass: "bg-red-500/20 text-red-300 border-red-500/30",
    emoji: "📉",
  },
];

export const DEFAULT_PRICE_NEGOTIATOR_CONFIG: PriceNegotiatorConfig = {
  heading: "HAZ TU OFERTA DE COMPRA",
  badgeText: "💸 Negociación directa con el vendedor",
  priceLabel: "Precio Base",
  previousPrice: 3850000,
  basePrice: 3600000,
  minPrice: 3000000,
  maxPrice: 3600000,
  initialOffer: 3600000,
  step: 25000,
  phoneNumber: "50683583707",
  quickPresets: [3250000, 3400000, 3500000, 3600000],
  feedbackTiers: DEFAULT_FEEDBACK_TIERS,
  ctaLabel: "Enviar Oferta al WhatsApp",
};
