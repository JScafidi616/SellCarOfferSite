import React, { useState, useMemo } from "react";

interface PriceNegotiatorProps {
  basePrice?: number;
  minPrice?: number;
  maxPrice?: number;
  step?: number;
  phoneNumber?: string;
  onOfferChange?: (offer: number) => void;
}

export default function PriceNegotiator({
  basePrice = 3600000,
  minPrice = 3000000,
  maxPrice = 3600000,
  step = 25000,
  phoneNumber = "50683583707",
  onOfferChange,
}: PriceNegotiatorProps) {
  const [offer, setOffer] = useState<number>(3450000);

  const formattedOffer = useMemo(() => {
    return "₡" + offer.toLocaleString("es-CR");
  }, [offer]);

  const feedback = useMemo(() => {
    if (offer >= basePrice) {
      return {
        label: "🔥 ¡Perfecto, trato cerrado al instante, Hablemos!.",
        badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
        emoji: "🤝",
      };
    }
    if (offer >= 3400000) {
      return {
        label: "⚡ Muy buena oferta — ¡Hablemos hoy mismo para cerrar!",
        badgeClass: "bg-amber-500/20 text-amber-300 border-amber-500/30",
        emoji: "💬",
      };
    }
    if (offer >= 3200000) {
      return {
        label: "🤔 Oferta considerable, si es pago de contado rápido.",
        badgeClass: "bg-orange-500/20 text-orange-300 border-orange-500/30",
        emoji: "⏱️",
      };
    }
    return {
      label: "😬 Un poco bajo para lo que incluye, pero hablemoslo.",
      badgeClass: "bg-red-500/20 text-red-300 border-red-500/30",
      emoji: "📉",
    };
  }, [offer, basePrice]);

  const whatsappUrl = useMemo(() => {
    const message = encodeURIComponent(
      `¡Hola, Vi el anuncio del Kia Rio y me Interesa!. Mi oferta seria es de ${formattedOffer} con traspaso incluido. ¿Cuándo podemos verlo?`,
    );
    return `https://wa.me/${phoneNumber}?text=${message}`;
  }, [formattedOffer, phoneNumber]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setOffer(val);
    onOfferChange?.(val);
  };

  const quickPresets = [3250000, 3400000, 3500000, 3600000];

  return (
    <>
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#131317] p-5 sm:p-8 shadow-2xl">
        {/* Subtle Dual Ambient Glow */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-60 w-60 rounded-full bg-[#ffb74d]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#e53935]/15 blur-3xl" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display mt-2 text-3xl sm:text-4xl tracking-wide text-white">
                HAZ TU OFERTA DE COMPRA
              </h2>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#ffb74d]/30 bg-[#ffb74d]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#ffb74d]">
                💸 Negociacion directa con el vendedor
              </span>
            </div>

            <div className="text-right">
              <span className="block text-xs uppercase tracking-wider text-[#9e9ea8]">
                Precio Base
              </span>
              <span className="font-mono-tech text-lg font-bold text-[#9e9ea8] line-through">
                ₡3.850.000
              </span>
              <span className="font-mono-tech ml-2 text-xl font-bold text-[#00e676]">
                ₡{basePrice.toLocaleString("es-CR")}
              </span>
            </div>
          </div>

          {/* Live Offer Display */}
          <div className="rounded-2xl border border-white/10 bg-[#0a0a0c]/90 p-5 text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-[#9e9ea8]">
              Tu Propuesta de Compra
            </p>
            <div className="font-mono-tech my-2 text-4xl sm:text-5xl font-bold tracking-tight text-white">
              {formattedOffer}
            </div>
            <div
              className={`mt-3 inline-flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${feedback.badgeClass}`}
            >
              <span>{feedback.label}</span>
            </div>
          </div>

          {/* Range Slider */}
          <div className="space-y-2">
            <div className="flex justify-between font-mono-tech text-xs text-[#9e9ea8]">
              <span>₡{(minPrice / 1000000).toFixed(1)}M</span>
              <span>Desliza para ajustar</span>
              <span>₡{(maxPrice / 1000000).toFixed(1)}M</span>
            </div>
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              step={step}
              value={offer}
              onChange={handleSliderChange}
              aria-label="Seleccionar oferta en colones"
            />
          </div>

          {/* Quick Preset Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {quickPresets.map((preset) => {
              const isSelected = offer === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setOffer(preset);
                    onOfferChange?.(preset);
                  }}
                  className={`font-mono-tech rounded-xl border px-3 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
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

          {/* Direct WhatsApp Action */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="wa-pulse flex w-full items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 py-4 text-center text-base sm:text-lg font-bold text-[#0a0a0c] transition-transform hover:scale-[1.01] active:scale-[0.99]"
          >
            <span>Enviar Oferta al WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
