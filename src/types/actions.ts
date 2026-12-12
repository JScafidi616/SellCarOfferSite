export type QuickActionKind = "navigation" | "contact";

export type QuickActionVariant = "nav" | "negotiate" | "call" | "whatsapp";

export interface QuickActionItem {
  id: string;
  label: string;
  sublabel?: string;
  href: string;
  kind: QuickActionKind;
  variant: QuickActionVariant;
  external?: boolean;
  ariaLabel?: string;
}

export interface QuickActionsConfig {
  eyebrow: string;
  highlightBadge: string;
  phoneDisplay: string;
  actions: QuickActionItem[];
}
