import React, { useState, useMemo } from "react";
import type { PriceNegotiatorConfig } from "../types/negotiator";
import { DEFAULT_PRICE_NEGOTIATOR_CONFIG } from "../data/cars/kiario2013/priceNegotiator";

interface PriceNegotiatorProps {
  config?: PriceNegotiatorConfig;
  basePrice?: number;
  minPrice?: number;
  maxPrice?: number;
  step?: number;
  phoneNumber?: string;
  onOfferChange?: (offer: number) => void;
}

export default function PriceNegotiator({
  config = DEFAULT_PRICE_NEGOTIATOR_CONFIG,
  basePrice = config.basePrice,
  minPrice = config.minPrice,
  maxPrice = config.maxPrice,
  step = config.step,
  phoneNumber = config.phoneNumber,
  onOfferChange,
}: PriceNegotiatorProps) {
  const [offer, setOffer] = useState<number>(config.initialOffer);

  const formattedOffer = useMemo(
    () => `₡${offer.toLocaleString("es-CR")}`,
    [offer],
  );

  const progressPercent = useMemo(() => {
    if (maxPrice <= minPrice) return 100;
    const clamped = Math.min(maxPrice, Math.max(minPrice, offer));
    return ((clamped - minPrice) / (maxPrice - minPrice)) * 100;
  }, [offer, minPrice, maxPrice]);

  const diffFromBase = basePrice - offer;

  const feedback = useMemo(() => {
    const sorted = [...config.feedbackTiers].sort(
      (a, b) => b.minAmount - a.minAmount,
    );
    return (
      sorted.find((tier) => offer >= tier.minAmount) ??
      sorted[sorted.length - 1]
    );
  }, [offer, config.feedbackTiers]);

  const whatsappUrl = useMemo(() => {
    const message = encodeURIComponent(
      `¡Hola! Vi el anuncio del Kia Rio y me interesa. Mi oferta seria es de ${formattedOffer} con traspaso incluido. ¿Cuándo podemos verlo?`,
    );
    return `https://wa.me/${phoneNumber}?text=${message}`;
  }, [formattedOffer, phoneNumber]);

  const updateOffer = (value: number) => {
    const clamped = Math.min(maxPrice, Math.max(minPrice, value));
    setOffer(clamped);
    onOfferChange?.(clamped);
  };

  return (
    <section
      id="negociar"
      aria-label="Negociador de precio y oferta por WhatsApp"
      className="relative min-w-0 overflow-hidden scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="relative min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#131317] p-3.5 shadow-2xl sm:p-8">
        {/* Subtle Dual Ambient Glow */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-60 w-60 rounded-full bg-[#ffb74d]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#e53935]/15 blur-3xl" />

        <div className="relative z-10 min-w-0 space-y-3.5 sm:space-y-6">
          {/* Header */}
          <div className="flex min-w-0 flex-col justify-between gap-3.5 sm:flex-row sm:items-end">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#ffb74d]/30 bg-[#ffb74d]/10 px-3 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#ffb74d]">
                {config.badgeText}
              </span>
              <h2 className="font-display mt-2 text-3xl sm:text-4xl tracking-wide text-white">
                {config.heading}
              </h2>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0a0a0c]/70 px-3 py-1.5 sm:block sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:text-right">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[#9e9ea8] sm:block">
                {config.priceLabel}
              </span>
              <div className="flex items-baseline gap-2 sm:justify-end">
                <span className="font-mono-tech text-xs font-bold text-[#9e9ea8] line-through sm:text-base">
                  ₡{config.previousPrice.toLocaleString("es-CR")}
                </span>
                <span className="font-mono-tech text-base font-bold text-[#00e676] sm:text-xl">
                  ₡{basePrice.toLocaleString("es-CR")}
                </span>
              </div>
            </div>
          </div>
          {/* Mobile-First Stack -> Desktop 12-Col Split */}
          <div className="grid min-w-0 grid-cols-1 gap-3 lg:grid-cols-12 lg:items-stretch lg:gap-6">
            {/* Live Offer Readout */}
            <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#0a0a0c]/90 p-3.5 text-center sm:p-6 lg:col-span-7">
              <div className="flex items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-widest text-[#9e9ea8] sm:text-[11px]">
                <span>Tu Propuesta</span>
                <span className="font-mono-tech rounded-md border border-white/10 bg-[#131317] px-2 py-0.5 text-[10px] text-[#ffb74d]">
                  {diffFromBase <= 0
                    ? "Precio base"
                    : `-₡${diffFromBase.toLocaleString("es-CR")}`}
                </span>
              </div>

              <div className="font-mono-tech my-1.5 text-3xl font-bold tracking-tight text-white sm:my-3 sm:text-5xl">
                {formattedOffer}
              </div>

              <div
                className={`mx-auto inline-flex max-w-full items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:py-2 sm:text-sm ${feedback.badgeClass}`}
              >
                <span className="break-words">{feedback.label}</span>
              </div>
            </div>

            {/* Controls + WhatsApp CTA */}
            <div className="flex min-w-0 flex-col justify-between gap-3 lg:col-span-5 lg:gap-4">
              <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0a0a0c]/60 p-3 sm:space-y-4 sm:p-4">
                {/* Range Slider with Visible Thumb Dot */}
                <div className="space-y-1.5 sm:space-y-2.5">
                  <div className="flex justify-between font-mono-tech text-[10px] text-[#9e9ea8] sm:text-[11px]">
                    <span>₡{(minPrice / 1000000).toFixed(1)}M</span>
                    <span>Desliza para ajustar</span>
                    <span>₡{(maxPrice / 1000000).toFixed(1)}M</span>
                  </div>

                  <div className="relative flex h-6 items-center sm:h-7">
                    {/* Track */}
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#1a1a20]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#ffb74d] to-[#00e676] transition-[width] duration-100"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>

                    {/* Visible Draggable Dot */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#0a0a0c] bg-[#00e676] shadow-[0_0_0_3px_rgba(0,230,118,0.25),0_2px_8px_rgba(0,0,0,0.6)] transition-[left] duration-100"
                      style={{ left: `${progressPercent}%` }}
                    />

                    {/* Accessible Native Range Input */}
                    <input
                      type="range"
                      min={minPrice}
                      max={maxPrice}
                      step={step}
                      value={offer}
                      onChange={(e) => updateOffer(Number(e.target.value))}
                      aria-label="Seleccionar oferta en colones"
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                  </div>
                </div>

                {/* Quick Preset Chips */}
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 sm:gap-2">
                  {config.quickPresets.map((preset) => {
                    const isSelected = offer === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => updateOffer(preset)}
                        className={`font-mono-tech min-h-[40px] rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer sm:min-h-[44px] sm:px-3 sm:py-2 sm:text-sm ${
                          isSelected
                            ? "border-[#e53935] bg-[#e53935]/20 text-white shadow-[0_0_15px_rgba(229,57,53,0.3)]"
                            : "border-white/10 bg-[#1a1a20] text-[#9e9ea8] hover:border-white/25 hover:text-white"
                        }`}
                      >
                        ₡{(preset / 1000000).toFixed(2)}M
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct WhatsApp Action */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-pulse flex min-h-[48px] w-full items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-4 py-3 text-center text-sm font-bold text-[#0a0a0c] transition-transform hover:bg-[#00e676] hover:scale-[1.01] active:scale-[0.99] sm:min-h-[54px] sm:px-5 sm:py-4 sm:text-base"
              >
                <span>{config.ctaLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
