import React from "react";
import type { CarSpecItem } from "../../types/specs";

interface SpecCardProps {
  item: CarSpecItem;
}

export default function SpecCard({ item }: SpecCardProps) {
  return (
    <article
      className={`group flex h-full min-h-[150px] min-w-0 flex-col justify-between rounded-2xl border p-3.5 sm:p-4 transition-colors ${
        item.highlight
          ? "border-[#00e676]/25 bg-[#0a0a0c]/90 hover:border-[#00e676]/50"
          : "border-white/10 bg-[#0a0a0c]/75 hover:border-white/25"
      }`}
    >
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[11px] font-semibold uppercase tracking-wider text-[#9e9ea8]">
            {item.label}
          </span>
          <span className="font-mono-tech shrink-0 rounded-md border border-white/10 bg-[#131317] px-2 py-0.5 text-[10px] uppercase text-[#ffb74d]">
            {item.category}
          </span>
        </div>

        <p
          className={`font-mono-tech mt-1.5 text-base sm:text-lg font-bold leading-tight break-words ${
            item.highlight ? "text-[#00e676]" : "text-white"
          }`}
        >
          {item.value}
        </p>
      </div>

      {item.note && (
        <p className="mt-2 text-xs leading-snug text-[#9e9ea8] break-words">
          {item.note}
        </p>
      )}
    </article>
  );
}
