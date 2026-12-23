import type { CarPhoto } from "../../../types/gallery";
import front from "../../../assets/kiario2013/car-2.webp";
import frontThumb from "../../../assets/kiario2013/car-2-thumb.webp";
import rear from "../../../assets/kiario2013/car-1.webp";
import rearThumb from "../../../assets/kiario2013/car-1-thumb.webp";
import interior from "../../../assets/kiario2013/car-3.webp";
import interiorThumb from "../../../assets/kiario2013/car-3-thumb.webp";

export const PHOTO_ZOOM_LEVELS = [1, 1.75, 2.5] as const;

export const DEFAULT_CAR_PHOTOS: CarPhoto[] = [
  {
    id: "front",
    src: front,
    thumbSrc: frontThumb,
    alt: "Kia Rio Hatchback 2013 vista frontal tres cuartos",
    tag: "EXTERIOR/FRONTAL",
    caption: "Línea deportiva hatchback con pintura cuidada y focos claros.",
  },
  {
    id: "rear",
    src: rear,
    thumbSrc: rearThumb,
    alt: "Kia Rio Hatchback 2013 vista trasera",
    tag: "EXTERIOR/POSTERIOR",
    caption: "Amplio maletero abatible ideal para viajes o uso diario.",
  },
  {
    id: "interior",
    src: interior,
    thumbSrc: interiorThumb,
    alt: "Kia Rio Hatchback 2013 interior",
    tag: "INTERIOR",
    caption: "Cabina limpia, controles al alcance y A/C enfriando al 100%.",
  },
];
