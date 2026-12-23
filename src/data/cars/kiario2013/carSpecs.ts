import type { CarSpecItem, SpecTabMeta } from "../../../types/specs";

export const SPEC_TABS: SpecTabMeta[] = [
  { id: "all", label: "Todos" },
  { id: "mecanica", label: "Mecánica" },
  { id: "papeles", label: "Papeles" },
  { id: "comodidad", label: "Comodidad" },
];

export const DEFAULT_CAR_SPECS: CarSpecItem[] = [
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
