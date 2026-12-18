import type { CarPhoto } from "../types/gallery";

export const DEFAULT_CAR_PHOTOS: CarPhoto[] = [
  {
    id: "front-34",
    src: "/car-2.png",
    alt: "Kia Rio Hatchback 2013 vista frontal tres cuartos",
    caption: "Línea deportiva hatchback con pintura cuidada y focos claros",
    tag: "Exterior/Frontal",
  },
  {
    id: "rear-34",
    src: "/car-1.png",
    alt: "Kia Rio Hatchback 2013 vista trasera",
    caption: "Amplio maletero abatible ideal para viajes o uso diario",
    tag: "Exterior/Trasera",
  },
  {
    id: "interior-dash",
    src: "/car-3.png",
    alt: "Interior y tablero de Kia Rio Hatchback 2013",
    caption: "Cabina limpia, controles al alcance y A/C enfriando al 100%",
    tag: "Interior",
  },
];

export const PHOTO_ZOOM_LEVELS = [1, 2, 2.75] as const;
