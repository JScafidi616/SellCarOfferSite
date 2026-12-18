import type { CarPhoto } from "../types/gallery";
import front from "../assets/car-2.png";
import rear from "../assets/car-1.png";
import interior from "../assets/car-3.png";

export const PHOTO_ZOOM_LEVELS = [1, 1.75, 2.5] as const;

export const DEFAULT_CAR_PHOTOS: CarPhoto[] = [
  {
    id: "front",
    src: front,
    alt: "Kia Rio Hatchback 2013 vista frontal tres cuartos",
    tag: "EXTERIOR/FRONTAL",
    caption: "Línea deportiva hatchback con pintura cuidada y focos claros.",
  },
  {
    id: "rear",
    src: rear,
    alt: "Kia Rio Hatchback 2013 vista trasera",
    tag: "EXTERIOR/POSTERIOR",
    caption: "Amplio maletero abatible ideal para viajes o uso diario.",
  },
  {
    id: "interior",
    src: interior,
    alt: "Kia Rio Hatchback 2013 interior",
    tag: "INTERIOR",
    caption: "Cabina limpia, controles al alcance y A/C enfriando al 100%.",
  },
];
