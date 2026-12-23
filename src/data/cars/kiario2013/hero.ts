import type { HeroConfig } from "../../../types/hero";

export const DEFAULT_HERO_CONFIG: HeroConfig = {
  ariaLabel: "Resumen principal del vehículo",
  statusBadge: "Disponible • Pérez Zeledón",
  titlePrefix: "EN VENTA - KIA RIO HATCHBACK",
  titleHighlight: "2013",
  highlights: [
    { id: "engine", label: "Gasolina 1.400 cc" },
    { id: "transmission", label: "Manual 6 velocidades" },
    { id: "marchamo", label: "Marchamo 2027", accent: true },
    { id: "traspaso", label: "Traspaso incluido", accent: true },
    { id: "Hibrido", label: "Gas LP" },
  ],
  priceStrip: {
    label: "Precio (Negociable)",
    previousPriceFormatted: "₡3.850.000",
    priceFormatted: "₡3.600.000",
    ctaLabel: "Estoy Interesado",
    ctaHref: "#acciones-rapidas",
    ctaAriaLabel: "Ir a acciones rápidas y contacto",
  },
};
