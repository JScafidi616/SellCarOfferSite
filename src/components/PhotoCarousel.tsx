import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  StrictMode,
} from "react";
import { createPortal } from "react-dom";
import type { CarPhoto, PhotoSource } from "../types/gallery";
import {
  DEFAULT_CAR_PHOTOS,
  PHOTO_ZOOM_LEVELS,
} from "../data/cars/kiario2013/carPhotos";

export type { CarPhoto };

interface PhotoCarouselProps {
  photos?: CarPhoto[];
  onSelectPhoto?: (photo: CarPhoto, index: number) => void;
}

const resolveSrc = (source?: PhotoSource): string => {
  if (!source) return "";
  return typeof source === "string" ? source : source.src;
};

function PhotoCarouselContent({
  photos = DEFAULT_CAR_PHOTOS,
  onSelectPhoto,
}: PhotoCarouselProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(false);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const viewerRef = useRef<HTMLDivElement | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const justPannedRef = useRef<boolean>(false);
  const panStartRef = useRef<{
    x: number;
    y: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);

  const total = photos.length;
  const currentPhoto = photos[activeIndex] ?? photos[0];

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const resetZoom = useCallback(() => {
    setZoomLevel(1);
    setPan({ x: 0, y: 0 });
    setIsDragging(false);
    panStartRef.current = null;
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (total === 0) return;
      const wrapped = ((index % total) + total) % total;
      setActiveIndex(wrapped);
      resetZoom();
      const target = photos[wrapped];
      if (target) {
        onSelectPhoto?.(target, wrapped);
      }
    },
    [total, photos, onSelectPhoto, resetZoom],
  );

  const prevPhoto = useCallback(
    () => goTo(activeIndex - 1),
    [goTo, activeIndex],
  );
  const nextPhoto = useCallback(
    () => goTo(activeIndex + 1),
    [goTo, activeIndex],
  );

  const openLightbox = useCallback(() => {
    resetZoom();
    setLightboxOpen(true);
  }, [resetZoom]);

  const closeLightbox = useCallback(() => {
    resetZoom();
    setLightboxOpen(false);
  }, [resetZoom]);

  const handleBackdropClick = useCallback(() => {
    if (justPannedRef.current) {
      justPannedRef.current = false;
      return;
    }
    closeLightbox();
  }, [closeLightbox]);

  const cycleZoom = useCallback(() => {
    setZoomLevel((prev) => {
      const currentIdx = PHOTO_ZOOM_LEVELS.indexOf(
        prev as (typeof PHOTO_ZOOM_LEVELS)[number],
      );
      const nextZoom =
        PHOTO_ZOOM_LEVELS[(currentIdx + 1) % PHOTO_ZOOM_LEVELS.length] ?? 1;
      if (nextZoom === 1) {
        setPan({ x: 0, y: 0 });
      }
      return nextZoom;
    });
  }, []);

  const clampPan = useCallback(
    (rawX: number, rawY: number, currentZoom: number) => {
      const rect = viewerRef.current?.getBoundingClientRect();
      const boxWidth = rect?.width ?? 640;
      const boxHeight = rect?.height ?? 420;
      const extraFactor = Math.max(0, currentZoom - 1) * 0.65;
      const maxX = Math.max(140, boxWidth * extraFactor);
      const maxY = Math.max(120, boxHeight * extraFactor);

      return {
        x: Math.max(-maxX, Math.min(maxX, rawX)),
        y: Math.max(-maxY, Math.min(maxY, rawY)),
      };
    },
    [],
  );

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevPhoto();
      if (e.key === "ArrowRight") nextPhoto();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, closeLightbox, prevPhoto, nextPhoto]);

  useEffect(() => {
    if (!isDragging) return;

    const handleWindowMouseMove = (e: MouseEvent) => {
      if (!panStartRef.current) return;
      const dx = e.clientX - panStartRef.current.x;
      const dy = e.clientY - panStartRef.current.y;

      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        panStartRef.current.moved = true;
        justPannedRef.current = true;
      }

      setPan(
        clampPan(
          panStartRef.current.originX + dx,
          panStartRef.current.originY + dy,
          zoomLevel,
        ),
      );
    };

    const handleWindowMouseUp = () => {
      setIsDragging(false);
      window.setTimeout(() => {
        justPannedRef.current = false;
      }, 0);
    };

    window.addEventListener("mousemove", handleWindowMouseMove);
    window.addEventListener("mouseup", handleWindowMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleWindowMouseMove);
      window.removeEventListener("mouseup", handleWindowMouseUp);
    };
  }, [isDragging, zoomLevel, clampPan]);

  const markBroken = (id: string) => {
    setBrokenIds((prev) => ({ ...prev, [id]: true }));
  };

  const handleStageTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    swipeStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleStageTouchEnd = (e: React.TouchEvent) => {
    if (!swipeStartRef.current || total <= 1) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - swipeStartRef.current.x;
    const dy = touch.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) {
        nextPhoto();
      } else {
        prevPhoto();
      }
    }
  };

  const handleLightboxTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;

    if (zoomLevel > 1) {
      panStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        originX: pan.x,
        originY: pan.y,
        moved: false,
      };
      return;
    }

    swipeStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleLightboxTouchMove = (e: React.TouchEvent) => {
    if (zoomLevel <= 1 || !panStartRef.current) return;
    const touch = e.touches[0];
    if (!touch) return;

    setPan(
      clampPan(
        panStartRef.current.originX + (touch.clientX - panStartRef.current.x),
        panStartRef.current.originY + (touch.clientY - panStartRef.current.y),
        zoomLevel,
      ),
    );
  };

  const handleLightboxTouchEnd = (e: React.TouchEvent) => {
    if (zoomLevel > 1) {
      panStartRef.current = null;
      return;
    }

    if (!swipeStartRef.current || total <= 1) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - swipeStartRef.current.x;
    const dy = touch.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) {
        nextPhoto();
      } else {
        prevPhoto();
      }
    }
  };

  const handleImageMouseDown = (e: React.MouseEvent<HTMLImageElement>) => {
    if (zoomLevel <= 1 || e.button !== 0) return;
    e.preventDefault();
    justPannedRef.current = false;
    panStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      originX: pan.x,
      originY: pan.y,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleImageClick = () => {
    if (panStartRef.current?.moved || justPannedRef.current) {
      panStartRef.current = null;
      return;
    }
    panStartRef.current = null;
    cycleZoom();
  };

  if (!currentPhoto) return null;

  const activeStageSrc = resolveSrc(currentPhoto.src);
  const activeLightboxSrc = resolveSrc(
    currentPhoto.lightboxSrc ?? currentPhoto.src,
  );

  const lightboxModal = lightboxOpen ? (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentPhoto.alt}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-[#0a0a0c]/95 p-3 sm:p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#131317] shadow-2xl"
      >
        {/* Single-row header: tag + counter left, CERRAR right */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:px-5 sm:py-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="truncate rounded-full bg-[#e53935]/20 px-2.5 py-0.5 font-mono-tech text-xs font-semibold text-[#e53935]">
              {currentPhoto.tag}
            </span>
            <span className="shrink-0 font-mono-tech text-xs text-[#9e9ea8]">
              {activeIndex + 1} / {total}
            </span>
          </div>

          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Cerrar vista ampliada"
            className="shrink-0 rounded-lg border border-white/15 bg-[#1a1a20] px-3 py-1 font-mono-tech text-xs text-white hover:border-[#e53935] transition cursor-pointer"
          >
            CERRAR ✕
          </button>
        </div>

        <div
          ref={viewerRef}
          onTouchStart={handleLightboxTouchStart}
          onTouchMove={handleLightboxTouchMove}
          onTouchEnd={handleLightboxTouchEnd}
          className="relative flex h-[62vh] sm:h-[70vh] touch-none items-center justify-center overflow-hidden bg-[#0a0a0c]"
        >
          {!brokenIds[currentPhoto.id] ? (
            <img
              src={activeLightboxSrc}
              alt={currentPhoto.alt}
              draggable={false}
              loading="eager"
              decoding="async"
              fetchPriority={activeIndex === 0 ? "high" : "auto"}
              onError={() => markBroken(currentPhoto.id)}
              onMouseDown={handleImageMouseDown}
              onClick={handleImageClick}
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoomLevel})`,
              }}
              className={`relative z-0 max-h-full max-w-full object-contain select-none ${
                isDragging ? "" : "transition-transform duration-200"
              } ${
                zoomLevel > 1
                  ? "cursor-grab active:cursor-grabbing"
                  : "cursor-zoom-in"
              }`}
            />
          ) : (
            <div className="flex h-72 w-full flex-col items-center justify-center gap-2 p-6 text-center">
              <p className="font-display text-3xl text-white">
                {currentPhoto.alt}
              </p>
              <p className="text-sm text-[#9e9ea8]">{currentPhoto.caption}</p>
            </div>
          )}

          {/* Overlay Zoom button: bottom-right of viewer so arrows stay clear */}
          {!brokenIds[currentPhoto.id] && (
            <button
              type="button"
              onClick={cycleZoom}
              aria-label="Alternar zoom de imagen"
              className={`absolute bottom-3 right-3 z-10 rounded-lg border px-3 py-1.5 font-mono-tech text-xs font-semibold backdrop-blur-md transition cursor-pointer ${
                zoomLevel > 1
                  ? "border-[#ffb74d] bg-[#ffb74d]/20 text-[#ffb74d]"
                  : "border-white/15 bg-[#131317]/90 text-white hover:border-white/30"
              }`}
            >
              ZOOM {zoomLevel}x
            </button>
          )}

          {total > 1 && zoomLevel === 1 && (
            <>
              <button
                type="button"
                onClick={prevPhoto}
                aria-label="Foto anterior"
                className="absolute left-3 top-1/2 z-10 flex h-10 w-10 sm:h-11 sm:w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#131317]/90 text-lg text-white hover:bg-[#e53935] transition cursor-pointer"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={nextPhoto}
                aria-label="Siguiente foto"
                className="absolute right-3 top-1/2 z-10 flex h-10 w-10 sm:h-11 sm:w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#131317]/90 text-lg text-white hover:bg-[#e53935] transition cursor-pointer"
              >
                ›
              </button>
            </>
          )}
        </div>

        <div className="flex min-h-[4.75rem] flex-col justify-between gap-2.5 border-t border-white/10 px-4 py-3.5 text-xs text-[#f4f4f6] sm:min-h-[3.75rem] sm:px-5 sm:text-sm">
          <span className="h-10 overflow-hidden sm:h-5">
            {currentPhoto.caption}
          </span>
          <span className="mt-auto font-mono-tech text-[11px] text-[#9e9ea8] sm:text-xs">
            {zoomLevel > 1
              ? "Arrastrá para mover • Tocá ZOOM para volver a 1x"
              : "Deslizá o usá ← / → • Tocá la foto para zoom"}
          </span>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <div className="relative z-0 space-y-3">
      {/* Main Stage */}
      <div
        onTouchStart={handleStageTouchStart}
        onTouchEnd={handleStageTouchEnd}
        className="group relative z-0 aspect-4/3 w-full touch-pan-y overflow-hidden rounded-3xl border border-white/10 bg-[#131317] shadow-2xl"
      >
        {/* Ambient Glow */}
        <div className="pointer-events-none absolute -bottom-20 -left-20 z-0 h-56 w-56 rounded-full bg-[#e53935]/15 blur-3xl" />

        {!brokenIds[currentPhoto.id] ? (
          <img
            src={activeStageSrc}
            alt={currentPhoto.alt}
            draggable={false}
            onError={() => markBroken(currentPhoto.id)}
            onClick={openLightbox}
            className="relative z-0 h-full w-full cursor-zoom-in object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div
            onClick={openLightbox}
            className="relative z-0 flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 bg-linear-to-br from-[#1a1a20] via-[#131317] to-[#0a0a0c] p-6 text-center"
          >
            <span className="rounded-full border border-[#ffb74d]/30 bg-[#ffb74d]/10 px-3 py-1 font-mono-tech text-xs text-[#ffb74d]">
              {currentPhoto.tag}
            </span>
            <p className="font-display text-2xl tracking-wide text-white">
              {currentPhoto.alt}
            </p>
            <p className="max-w-xs text-xs text-[#9e9ea8]">
              Coloca tus imágenes en{" "}
              <code className="font-mono-tech text-[#f4f4f6]">
                public/photos/
              </code>{" "}
              o pásalas por la prop{" "}
              <code className="font-mono-tech text-[#f4f4f6]">photos</code>
            </p>
          </div>
        )}

        {/* Top Badges */}
        <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-10 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-[#0a0a0c]/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
            {currentPhoto.tag}
          </span>
          <span className="font-mono-tech rounded-full border border-white/15 bg-[#0a0a0c]/80 px-2.5 py-1 text-xs font-semibold text-[#ffb74d] backdrop-blur-md">
            {activeIndex + 1} / {total}
          </span>
        </div>

        {/* Left / Right Arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prevPhoto}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0a0a0c]/80 text-white backdrop-blur-md transition hover:border-[#e53935] hover:bg-[#e53935] cursor-pointer"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={nextPhoto}
              aria-label="Siguiente foto"
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0a0a0c]/80 text-white backdrop-blur-md transition hover:border-[#e53935] hover:bg-[#e53935] cursor-pointer"
            >
              ›
            </button>
          </>
        )}

        {/* Bottom Caption Bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-end px-3.5 pb-3.5">
          <button
            type="button"
            onClick={openLightbox}
            aria-label="Ampliar foto"
            className="pointer-events-auto shrink-0 rounded-lg border border-white/15 bg-[#131317]/90 px-2.5 py-1 font-mono-tech text-[11px] text-[#9e9ea8] backdrop-blur-md hover:border-white/30 hover:text-white transition cursor-pointer"
          >
            AMPLIAR ⤢
          </button>
        </div>
      </div>

      {/* Thumbnail Strip */}
      {total > 1 && (
        <div className="grid grid-cols-3 gap-2">
          {photos.map((photo, idx) => {
            const isActive = idx === activeIndex;
            const thumbSrc = resolveSrc(photo.thumbSrc ?? photo.src);
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Ver ${photo.alt}`}
                className={`group relative aspect-4/3 overflow-hidden rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? "border-[#e53935] ring-2 ring-[#e53935]/40"
                    : "border-white/10 opacity-65 hover:opacity-100 hover:border-white/25"
                }`}
              >
                {!brokenIds[photo.id] ? (
                  <img
                    src={thumbSrc}
                    alt={photo.alt}
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                    onError={() => markBroken(photo.id)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#131317] p-1 text-center">
                    <span className="font-mono-tech text-[10px] font-bold text-[#ffb74d]">
                      #{idx + 1}
                    </span>
                    <span className="line-clamp-1 text-[10px] text-[#9e9ea8]">
                      {photo.tag}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal (portaled to body to escape parent stacking contexts) */}
      {isMounted && lightboxModal
        ? createPortal(lightboxModal, document.body)
        : null}
    </div>
  );
}

export default function PhotoCarousel(props: PhotoCarouselProps) {
  if (!import.meta.env.DEV) {
    return <PhotoCarouselContent {...props} />;
  }

  return (
    <StrictMode>
      <PhotoCarouselContent {...props} />
    </StrictMode>
  );
}
