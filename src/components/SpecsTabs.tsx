import React, {
  useState,
  useMemo,
  useEffect,
  useRef,
  useCallback,
} from "react";
import type { CarSpecItem, SpecTab } from "../types/specs";
import { DEFAULT_CAR_SPECS, SPEC_TABS } from "../data/cars/kiario2013/carSpecs";
import SpecCard from "./carSpecs/SpecCard";

interface SpecsTabsProps {
  specs?: CarSpecItem[];
  initialTab?: SpecTab;
  onTabChange?: (tab: SpecTab) => void;
}

const RESUME_DELAY_MS = 2000;
const SCROLL_SPEED_PX_PER_SEC = 26;

export default function SpecsTabs({
  specs = DEFAULT_CAR_SPECS,
  initialTab = "all",
  onTabChange,
}: SpecsTabsProps) {
  const [activeTab, setActiveTab] = useState<SpecTab>(initialTab);
  const [manuallyPaused, setManuallyPaused] = useState<boolean>(false);
  const [interactionPaused, setInteractionPaused] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] =
    useState<boolean>(false);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const firstHalfRef = useRef<HTMLDivElement | null>(null);

  const scrollPosRef = useRef<number>(0);
  const lastTimeRef = useRef<number | null>(null);
  const resumeTimerRef = useRef<number | null>(null);
  const isTouchingRef = useRef<boolean>(false);
  const isAutoScrollingRef = useRef<boolean>(false);
  const pausedRef = useRef<boolean>(false);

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

  const hasLoop = filteredSpecs.length > 2 && !prefersReducedMotion;
  const isPaused = manuallyPaused || interactionPaused || prefersReducedMotion;

  useEffect(() => {
    pausedRef.current = isPaused;
    if (!isPaused) {
      lastTimeRef.current = null;
    }
  }, [isPaused]);

  const getLoopHeight = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return 0;
    if (firstHalfRef.current && firstHalfRef.current.offsetHeight > 0) {
      return firstHalfRef.current.offsetHeight;
    }
    return el.scrollHeight / 2;
  }, []);

  const clearResumeTimer = useCallback(() => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }, []);

  const scheduleResume = useCallback(() => {
    clearResumeTimer();
    if (prefersReducedMotion || manuallyPaused || isTouchingRef.current) return;

    resumeTimerRef.current = window.setTimeout(() => {
      setInteractionPaused(false);
      lastTimeRef.current = null;
    }, RESUME_DELAY_MS);
  }, [clearResumeTimer, manuallyPaused, prefersReducedMotion]);

  const pauseForIdle = useCallback(() => {
    if (prefersReducedMotion || manuallyPaused) return;
    setInteractionPaused(true);
    scheduleResume();
  }, [manuallyPaused, prefersReducedMotion, scheduleResume]);

  useEffect(() => {
    return () => clearResumeTimer();
  }, [clearResumeTimer]);

  // Reset position on tab change
  useEffect(() => {
    clearResumeTimer();
    setInteractionPaused(false);
    scrollPosRef.current = 0;
    lastTimeRef.current = null;

    const el = scrollContainerRef.current;
    if (el) {
      isAutoScrollingRef.current = true;
      el.scrollTop = 0;
      requestAnimationFrame(() => {
        isAutoScrollingRef.current = false;
      });
    }
  }, [activeTab, filteredSpecs.length, clearResumeTimer]);

  // Continuous auto-scroll loop (reads pausedRef so pausing never tears down rAF)
  useEffect(() => {
    if (!hasLoop) return;

    let rafId = 0;

    const step = (now: number) => {
      const el = scrollContainerRef.current;
      const loopHeight = getLoopHeight();

      if (
        el &&
        loopHeight > 0 &&
        !pausedRef.current &&
        !isTouchingRef.current
      ) {
        if (lastTimeRef.current !== null) {
          const dt = Math.min((now - lastTimeRef.current) / 1000, 0.1);
          let nextPos = el.scrollTop + SCROLL_SPEED_PX_PER_SEC * dt;

          // Clamp/wrap strictly inside [0, loopHeight)
          if (nextPos >= loopHeight) {
            nextPos = nextPos % loopHeight;
          } else if (nextPos < 0) {
            nextPos = ((nextPos % loopHeight) + loopHeight) % loopHeight;
          }

          scrollPosRef.current = nextPos;
          isAutoScrollingRef.current = true;
          el.scrollTop = nextPos;
          requestAnimationFrame(() => {
            isAutoScrollingRef.current = false;
          });
        }
        lastTimeRef.current = now;
      } else {
        lastTimeRef.current = now;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [hasLoop, getLoopHeight]);

  const handleUserScroll = () => {
    const el = scrollContainerRef.current;
    if (!el || isAutoScrollingRef.current) return;

    const loopHeight = getLoopHeight();
    if (loopHeight > 0) {
      // Seamlessly wrap both downward past loopHeight and upward past 0
      if (el.scrollTop >= loopHeight) {
        isAutoScrollingRef.current = true;
        el.scrollTop -= loopHeight;
        requestAnimationFrame(() => {
          isAutoScrollingRef.current = false;
        });
      } else if (el.scrollTop <= 0) {
        isAutoScrollingRef.current = true;
        el.scrollTop += loopHeight;
        requestAnimationFrame(() => {
          isAutoScrollingRef.current = false;
        });
      }
    }

    scrollPosRef.current = el.scrollTop;
    pauseForIdle();
  };

  const handleTouchStart = () => {
    isTouchingRef.current = true;
    clearResumeTimer();
    if (!prefersReducedMotion && !manuallyPaused) {
      setInteractionPaused(true);
    }
  };

  const handleTouchEnd = () => {
    isTouchingRef.current = false;
    scheduleResume();
  };

  const handleToggleManualPause = () => {
    clearResumeTimer();
    setInteractionPaused(false);
    setManuallyPaused((prev) => !prev);
  };

  const handleSelectTab = (tab: SpecTab) => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };

  return (
    <section
      id="specs-tabs"
      aria-labelledby="specs-tabs-section-heading"
      className="relative min-w-0 overflow-hidden scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="relative min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#131317] p-4 shadow-2xl sm:p-8">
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
                className="font-display mt-2 text-3xl tracking-wide text-white sm:text-4xl"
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
                    className={`min-w-0 flex-auto cursor-pointer whitespace-nowrap rounded-xl px-1.5 py-2 text-center text-[11px] font-semibold transition-all sm:flex-initial sm:px-3.5 sm:text-sm ${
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

          {/* Mobile View: Bounded bidirectional loop + 2s auto-resume */}
          <div className="sm:hidden">
            {filteredSpecs.length > 2 ? (
              <>
                <div className="relative overflow-hidden rounded-2xl">
                  <div
                    ref={scrollContainerRef}
                    onScroll={handleUserScroll}
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                    onTouchCancel={handleTouchEnd}
                    onWheel={pauseForIdle}
                    onPointerDown={pauseForIdle}
                    className="flex h-[324px] touch-pan-y flex-col gap-3 overflow-y-auto overscroll-y-contain pr-0.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                  >
                    <div ref={firstHalfRef} className="flex flex-col gap-3">
                      {filteredSpecs.map((item) => (
                        <div
                          key={`a-${item.id}`}
                          className="min-h-[150px] shrink-0"
                        >
                          <SpecCard item={item} />
                        </div>
                      ))}
                    </div>
                    <div aria-hidden="true" className="flex flex-col gap-3">
                      {filteredSpecs.map((item) => (
                        <div
                          key={`b-${item.id}`}
                          className="min-h-[150px] shrink-0"
                        >
                          <SpecCard item={item} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-[#131317] to-transparent" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-[#131317] to-transparent" />
                </div>

                <div className="mt-2 flex min-h-6 items-center justify-between px-1 text-[11px] text-[#9e9ea8]">
                  <span>
                    {prefersReducedMotion
                      ? "Desplazamiento automático desactivado"
                      : manuallyPaused
                        ? "Desplazamiento pausado"
                        : interactionPaused
                          ? "En pausa • Reanuda en 2s"
                          : "Deslizá para explorar • Auto"}
                  </span>
                  {!prefersReducedMotion && (
                    <button
                      type="button"
                      onClick={handleToggleManualPause}
                      className="cursor-pointer rounded-md border border-white/10 bg-[#0a0a0c] px-2 py-0.5 font-mono-tech text-[10px] uppercase text-[#ffb74d]"
                    >
                      {manuallyPaused ? "Reanudar" : "Pausar"}
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                <div
                  className={`flex h-[324px] flex-col gap-3 overflow-hidden rounded-2xl ${
                    filteredSpecs.length === 1
                      ? "justify-center"
                      : "justify-between"
                  }`}
                >
                  {filteredSpecs.map((item) => (
                    <div key={item.id} className="min-h-[150px] flex-1">
                      <SpecCard item={item} />
                    </div>
                  ))}
                </div>

                <div className="mt-2 flex min-h-6 items-center justify-between px-1 text-[11px] text-[#9e9ea8]">
                  <span>
                    {filteredSpecs.length === 1
                      ? "1 especificación en esta categoría"
                      : `${filteredSpecs.length} especificaciones en esta categoría`}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase text-[#9e9ea8]/80">
                    Vista completa
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Desktop View: Equal row heights with min-h-[150px] and no max-height */}
          <div
            className={`hidden w-full min-w-0 auto-rows-fr sm:grid ${desktopLayoutClass} gap-3.5`}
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
