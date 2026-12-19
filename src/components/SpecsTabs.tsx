import React, { useState, useMemo, useEffect, useRef } from "react";
import type { CarSpecItem, SpecTab } from "../types/specs";
import { DEFAULT_CAR_SPECS, SPEC_TABS } from "../data/carSpecs";
import SpecCard from "./carSpecs/SpecCard";

interface SpecsTabsProps {
  specs?: CarSpecItem[];
  initialTab?: SpecTab;
  onTabChange?: (tab: SpecTab) => void;
}

export default function SpecsTabs({
  specs = DEFAULT_CAR_SPECS,
  initialTab = "all",
  onTabChange,
}: SpecsTabsProps) {
  const [activeTab, setActiveTab] = useState<SpecTab>(initialTab);
  const [pausedMobile, setPausedMobile] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] =
    useState<boolean>(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef<number>(0);
  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const filteredSpecs = useMemo(() => {
    if (activeTab === "all") return specs;
    return specs.filter((item) => item.category === activeTab);
  }, [specs, activeTab]);

  // Desktop: single row equal-width columns up to 4 items; 4-column multi-row for 5+ items
  const desktopLayoutClass = useMemo(() => {
    const count = filteredSpecs.length;
    if (count === 0) return "grid-cols-1";
    if (count <= 4) {
      return "grid-flow-col auto-cols-fr";
    }
    return "grid-cols-2 lg:grid-cols-4";
  }, [filteredSpecs.length]);

  const shouldScrollMobile =
    filteredSpecs.length > 2 && !pausedMobile && !prefersReducedMotion;

  useEffect(() => {
    offsetRef.current = 0;
    lastTimeRef.current = null;
    if (trackRef.current) {
      trackRef.current.style.transform = "translate3d(0, 0px, 0)";
    }
  }, [activeTab]);

  useEffect(() => {
    if (!shouldScrollMobile) {
      lastTimeRef.current = null;
      return;
    }

    let rafId = 0;
    const speedPxPerSec = 18;

    const step = (now: number) => {
      if (lastTimeRef.current !== null && trackRef.current) {
        const dt = Math.min((now - lastTimeRef.current) / 1000, 0.1);
        const halfHeight = trackRef.current.scrollHeight / 2;

        if (halfHeight > 0) {
          offsetRef.current += speedPxPerSec * dt;
          if (offsetRef.current >= halfHeight) {
            offsetRef.current %= halfHeight;
          }
          trackRef.current.style.transform = `translate3d(0, -${offsetRef.current}px, 0)`;
        }
      }

      lastTimeRef.current = now;
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [shouldScrollMobile, filteredSpecs.length]);

  const handleSelectTab = (tab: SpecTab) => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };

  return (
    <section
      id="specs-tabs"
      aria-labelledby="specs-tabs-section-heading"
      className="min-w-0 overflow-hidden scroll-mt-16 sm:scroll-mt-20 relative"
    >
      <div className="relative min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#131317] p-4 sm:p-8 shadow-2xl">
        <div className="pointer-events-none absolute -top-24 -left-24 h-60 w-60 rounded-full bg-[#ffb74d]/10 blur-3xl" />

        <div className="relative z-10 min-w-0 space-y-5 sm:space-y-6">
          {/* Header */}
          <div className="flex min-w-0 flex-col justify-between gap-3.5 sm:flex-row sm:items-end">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e53935]/30 bg-[#e53935]/10 px-3 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#ff6b6b]">
                🔧 Ficha Técnica
              </span>
              <h2
                id="specs-tabs-section-heading"
                className="font-display mt-2 text-3xl sm:text-4xl tracking-wide text-white"
              >
                DETALLES DEL VEHÍCULO
              </h2>
            </div>

            {/* Simple Tabs (Includes "Todos") */}
            <div
              role="tablist"
              aria-label="Categorías de especificaciones"
              className="flex w-full min-w-0 items-center gap-1 rounded-2xl border border-white/10 bg-[#0a0a0c] p-1 sm:inline-flex sm:w-auto sm:gap-1.5 sm:p-1.5"
            >
              {SPEC_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectTab(tab.id)}
                    className={`flex-auto sm:flex-initial min-w-0 rounded-xl px-1.5 py-2 text-[11px] sm:px-3.5 sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap text-center ${
                      isSelected
                        ? "bg-[#c62828] text-white shadow-lg shadow-[#c62828]/25"
                        : "text-[#9e9ea8] hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile View: Uniform 150px minimum height per card */}
          <div
            onTouchStart={() => setPausedMobile(true)}
            onTouchEnd={() => setPausedMobile(false)}
            className="sm:hidden"
          >
            {filteredSpecs.length > 2 ? (
              <>
                <div className="relative h-[324px] overflow-hidden rounded-2xl">
                  <div
                    ref={trackRef}
                    className="flex flex-col gap-3 will-change-transform"
                  >
                    {[...filteredSpecs, ...filteredSpecs].map((item, idx) => (
                      <div
                        key={`${item.id}-${idx}`}
                        className="min-h-[150px] shrink-0"
                      >
                        <SpecCard item={item} />
                      </div>
                    ))}
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-[#131317] to-transparent" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-[#131317] to-transparent" />
                </div>

                <div className="mt-2 flex min-h-6 items-center justify-between px-1 text-[11px] text-[#9e9ea8]">
                  <span>
                    {pausedMobile || prefersReducedMotion
                      ? "Desplazamiento pausado"
                      : "Desplazamiento lento • Tocá para pausar"}
                  </span>
                  {!prefersReducedMotion && (
                    <button
                      type="button"
                      onClick={() => setPausedMobile((prev) => !prev)}
                      className="font-mono-tech rounded-md border border-white/10 bg-[#0a0a0c] px-2 py-0.5 text-[10px] uppercase text-[#ffb74d] cursor-pointer"
                    >
                      {pausedMobile ? "Reanudar" : "Pausar"}
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="grid auto-rows-fr grid-cols-1 gap-3">
                {filteredSpecs.map((item) => (
                  <SpecCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>

          {/* Desktop View: Equal row heights with min-h-[150px] and no max-height */}
          <div
            className={`hidden sm:grid auto-rows-fr w-full min-w-0 ${desktopLayoutClass} gap-3.5`}
          >
            {filteredSpecs.map((item) => (
              <SpecCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
