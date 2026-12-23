import type { CarListing } from "../../../types/car";
import { HEADER_CONFIG } from "./header";
import { DEFAULT_HERO_CONFIG } from "./hero";
import { QUICK_ACTIONS_CONFIG } from "./quickActions";
import { DEFAULT_CAR_PHOTOS, PHOTO_ZOOM_LEVELS } from "./carPhotos";
import { DEFAULT_CAR_SPECS, SPEC_TABS } from "./carSpecs";
import { DEFAULT_PRICE_NEGOTIATOR_CONFIG } from "./priceNegotiator";
import { FOOTER_CONFIG } from "./footer";

export const kiaRio2013: CarListing = {
  slug: "kiario2013",
  seo: {
    title: "Vendo Kia Rio Hatchback 2013",
    description:
      "Motor 1,400 cc, caja manual de 6 velocidades, Marchamo 2027 pago y traspaso incluido. Ubicado en San Isidro de El General, Pérez Zeledón.",
    ogImage: "/cars/kiario2013/car-2-thumb.webp",
    ogImageType: "image/webp",
    lastmod: "2026-12-22",
    priceColones: 3_600_000,
    currency: "CRC",
    make: "Kia",
    model: "Rio",
    year: 2013,
    bodyType: "Hatchback",
    transmission: "Manual de 6 velocidades",
    engine: "1,400 cc",
    locationCity: "San Isidro de El General",
  },
  header: HEADER_CONFIG,
  hero: DEFAULT_HERO_CONFIG,
  quickActions: QUICK_ACTIONS_CONFIG,
  gallery: DEFAULT_CAR_PHOTOS,
  photoZoomLevels: PHOTO_ZOOM_LEVELS,
  specTabs: SPEC_TABS,
  specs: DEFAULT_CAR_SPECS,
  negotiator: DEFAULT_PRICE_NEGOTIATOR_CONFIG,
  footer: FOOTER_CONFIG,
};
