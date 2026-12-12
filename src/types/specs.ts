export type SpecCategory = "mecanica" | "papeles" | "comodidad";
export type SpecTab = "all" | SpecCategory;

export interface CarSpecItem {
  id: string;
  category: SpecCategory;
  label: string;
  value: string;
  note?: string;
  highlight?: boolean;
}

export interface SpecTabMeta {
  id: SpecTab;
  label: string;
}
