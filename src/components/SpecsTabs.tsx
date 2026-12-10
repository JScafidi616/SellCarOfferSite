import React, { useState, useMemo, useEffect } from "react";

export type SpecCategory = "mecanica" | "papeles" | "comodidad";

export interface CarSpecItem {
  id: string;
  category: SpecCategory;
  label: string;
  value: string;
  note?: string;
  highlight?: boolean;
}

interface SpecsTabsProps {
  specs?: CarSpecItem[];
  initialCategories?: SpecCategory[];
  mobilePreviewCount?: number;
  onCategoriesChange?: (activeCategories: SpecCategory[]) => void;
}

const DEFAULT_SPECS: CarSpecItem[] = [
  {
    id: "year-model",
    category: "mecanica",
    label: "Año y Versión",
    value: "2013 • Hatchback",
    note: "Línea compacta y práctica",
  },
  {
    id: "engine",
    category: "mecanica",
    label: "Motor",
    value: "1.400 cc Gasolina",
    note: "Rendimiento destacado en ciudad y carretera",
    highlight: true,
  },
  {
    id: "transmission",
    category: "mecanica",
    label: "Transmisión",
    value: "Manual 6 velocidades",
    note: "Acoplamiento preciso y sexto cambio para crucero",
  },
  {
    id: "marchamo",
    category: "papeles",
    label: "Marchamo",
    value: "2027 al día",
    note: "Listo sin trámites pendientes de derecho de circulación",
    highlight: true,
  },
  {
    id: "traspaso",
    category: "papeles",
    label: "Traspaso",
    value: "Incluido en el precio",
    note: "Trato directo y transparente",
    highlight: true,
  },
  {
    id: "inspection",
    category: "papeles",
    label: "Revisión Técnica",
    value: "Al día",
    note: "Documentación en regla para circular",
  },
  {
    id: "ac",
    category: "comodidad",
    label: "Aire Acondicionado",
    value: "Enfriando al 100%",
    note: "Ideal para días calurosos",
    highlight: true,
  },
  {
    id: "cabin",
    category: "comodidad",
    label: "Interior y Espacio",
    value: "5 pasajeros • Maletero abatible",
    note: "Cabina cuidada y versátil para carga o familia",
  },
];

const CATEGORIES: { id: SpecCategory; label: string }[] = [
  { id: "mecanica", label: "Mecánica" },
  { id: "papeles", label: "Papeles" },
  { id: "comodidad", label: "Comodidad" },
];

const ALL_CATEGORIES: SpecCategory[] = ["mecanica", "papeles", "comodidad"];

export default function SpecsTabs({
  specs = DEFAULT_SPECS,
  initialCategories = ALL_CATEGORIES,
  mobilePreviewCount = 3,
  onCategoriesChange,
}: SpecsTabsProps) {
  const [activeCategories, setActiveCategories] =
    useState<SpecCategory[]>(initialCategories);
  const [showAllMobile, setShowAllMobile] = useState<boolean>(false);

  const counts = useMemo(() => {
    const base: Record<SpecCategory, number> = {
      mecanica: 0,
      papeles: 0,
      comodidad: 0,
    };
    for (const item of specs) {
      base[item.category] += 1;
    }
    return base;
  }, [specs]);

  const filteredSpecs = useMemo(() => {
    if (activeCategories.length === 0) return [];
    const selectedSet = new Set(activeCategories);
    return specs.filter((item) => selectedSet.has(item.category));
  }, [specs, activeCategories]);

  const hasExtraMobileItems = filteredSpecs.length > mobilePreviewCount;

  useEffect(() => {
    setShowAllMobile(false);
  }, [activeCategories]);

  const handleToggle = (category: SpecCategory) => {
    setActiveCategories((prev) => {
      const exists = prev.includes(category);
      const next = exists
        ? prev.filter((item) => item !== category)
        : [...prev, category];
      onCategoriesChange?.(next);
      return next;
    });
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#131317] p-5 sm:p-8 shadow-2xl">
      <div className="pointer-events-none absolute -top-24 -left-24 h-60 w-60 rounded-full bg-[#ffb74d]/10 blur-3xl" />

      <div className="relative z-10 space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e53935]/30 bg-[#e53935]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#e53935]">
              🔧 Ficha Técnica
            </span>
            <h2
              id="specs-tabs-section-heading"
              className="font-display mt-2 text-3xl sm:text-4xl tracking-wide text-white"
            >
              DETALLES DEL VEHÍCULO
            </h2>
          </div>

          {/* 3-Button Category Toggle Group */}
          <div
            role="group"
            aria-label="Alternar categorías de especificaciones"
            className="grid grid-cols-3 gap-1.5 rounded-2xl border border-white/10 bg-[#0a0a0c] p-1.5 sm:inline-flex sm:w-auto"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategories.includes(cat.id);
              const count = counts[cat.id];
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleToggle(cat.id)}
                  className={`inline-flex min-w-0 items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs sm:px-3.5 sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#e53935] text-white shadow-[0_0_15px_rgba(229,57,53,0.35)]"
                      : "text-[#9e9ea8] hover:bg-[#1a1a20] hover:text-white"
                  }`}
                >
                  <span className="truncate">{cat.label}</span>
                  <span
                    className={`font-mono-tech shrink-0 rounded-md px-1.5 py-0.5 text-[10px] sm:text-[11px] ${
                      isSelected
                        ? "bg-black/25 text-white"
                        : "bg-[#131317] text-[#ffb74d]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Specs Grid */}
        {filteredSpecs.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredSpecs.map((item, idx) => {
                const hiddenOnMobile =
                  !showAllMobile && idx >= mobilePreviewCount;
                return (
                  <article
                    key={item.id}
                    className={`group min-w-0 rounded-2xl border p-4 transition-colors ${
                      hiddenOnMobile ? "hidden sm:block" : ""
                    } ${
                      item.highlight
                        ? "border-[#00e676]/25 bg-[#0a0a0c]/90 hover:border-[#00e676]/50"
                        : "border-white/10 bg-[#0a0a0c]/75 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9e9ea8]">
                        {item.label}
                      </span>
                      <span className="font-mono-tech rounded-md border border-white/10 bg-[#131317] px-2 py-0.5 text-[10px] uppercase text-[#ffb74d]">
                        {item.category}
                      </span>
                    </div>

                    <p
                      className={`font-mono-tech mt-2 text-lg font-bold break-words ${
                        item.highlight ? "text-[#00e676]" : "text-white"
                      }`}
                    >
                      {item.value}
                    </p>

                    {item.note && (
                      <p className="mt-1.5 text-xs leading-relaxed text-[#9e9ea8]">
                        {item.note}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>

            {/* Mobile-only Show More / Show Less Button */}
            {hasExtraMobileItems && (
              <div className="sm:hidden pt-1">
                <button
                  type="button"
                  aria-expanded={showAllMobile}
                  onClick={() => setShowAllMobile((prev) => !prev)}
                  className="font-mono-tech flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-[#0a0a0c] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-[#ffb74d]/50 hover:text-[#ffb74d] transition cursor-pointer"
                >
                  {showAllMobile ? (
                    <span>Mostrar menos detalles ↑</span>
                  ) : (
                    <span>
                      Ver {filteredSpecs.length - mobilePreviewCount} detalles
                      más ↓
                    </span>
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/15 bg-[#0a0a0c]/70 p-6 text-center">
            <p className="text-sm text-[#9e9ea8]">
              Activá al menos una categoría (
              <strong className="text-white">Mecánica</strong>,{" "}
              <strong className="text-white">Papeles</strong> o{" "}
              <strong className="text-white">Comodidad</strong>) para ver los
              detalles.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
