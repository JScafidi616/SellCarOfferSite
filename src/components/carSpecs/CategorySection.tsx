import React from "react";
import type { CarSpecItem, SpecCategory } from "../../types/specs";
import SpecCard from "./SpecCard";

interface CategorySectionProps {
  category: SpecCategory;
  label: string;
  items: CarSpecItem[];
  showAllMobile: boolean;
  mobileRemainingBudget: number;
  showHeading?: boolean;
}

export default function CategorySection({
  category,
  label,
  items,
  showAllMobile,
  mobileRemainingBudget,
  showHeading = false,
}: CategorySectionProps) {
  if (items.length === 0) return null;

  let budgetLeft = Math.max(0, mobileRemainingBudget);

  return (
    <div data-category={category} className="min-w-0 space-y-2.5">
      {showHeading && (
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-1.5">
          <h3 className="font-display text-xl tracking-wide text-white">
            {label}
          </h3>
          <span className="font-mono-tech text-xs text-[#ffb74d]">
            {items.length}
          </span>
        </div>
      )}

      <div className="grid min-w-0 grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const isVisibleOnMobile = showAllMobile || budgetLeft > 0;
          if (!showAllMobile && budgetLeft > 0) {
            budgetLeft -= 1;
          }

          return <SpecCard key={item.id} item={item} />;
        })}
      </div>
    </div>
  );
}
