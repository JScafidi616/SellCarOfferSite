import type { QuickActionsConfig } from "../../../types/actions";

const PHONE_RAW = "+50683583707";
const PHONE_DISPLAY = "8358-3707";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "¡Hola! Me interesa ver el Kia Rio Hatchback 2013.",
);

export const QUICK_ACTIONS_CONFIG: QuickActionsConfig = {
  eyebrow: "Navegación y contacto directo",
  highlightBadge: "Traspaso + Marchamo 2027",
  phoneDisplay: PHONE_DISPLAY,
  actions: [
    {
      id: "view-specs",
      label: "Ficha técnica",
      sublabel: "Ficha técnica",
      href: "#specs-tabs",
      kind: "navigation",
      variant: "nav",
    },
    {
      id: "negotiate-price",
      label: "Negociar precio",
      sublabel: "₡3.6M negociable",
      href: "#negociar",
      kind: "navigation",
      variant: "negotiate",
    },
    {
      id: "direct-call",
      label: `Llamar ${PHONE_DISPLAY}`,
      sublabel: PHONE_DISPLAY,
      href: `tel:${PHONE_RAW}`,
      kind: "contact",
      variant: "call",
      ariaLabel: `Llamar al ${PHONE_DISPLAY}`,
    },
    {
      id: "whatsapp-chat",
      label: "Chat WhatsApp",
      sublabel: "Respuesta rápida",
      href: `https://wa.me/50683583707?text=${WHATSAPP_MESSAGE}`,
      kind: "contact",
      variant: "whatsapp",
      external: true,
      ariaLabel: "Contactar por WhatsApp",
    },
  ],
};
