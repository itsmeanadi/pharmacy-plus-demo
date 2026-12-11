"use client";

import type { Category } from "@/types/database";

interface CategoryFilterProps {
  categories: Category[];
  selectedSlug: string;
  onSelect: (slug: string) => void;
}

export function CategoryFilter({
  categories,
  selectedSlug,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
      <button
        type="button"
        onClick={() => onSelect("all")}
        className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
          selectedSlug === "all"
            ? "bg-teal-700 text-white shadow-xs"
            : "border border-slate-200 bg-white text-slate-700 hover:border-teal-600 hover:text-teal-700"
        }`}
      >
        All Categories
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onSelect(cat.slug)}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            selectedSlug === cat.slug
              ? "bg-teal-700 text-white shadow-xs"
              : "border border-slate-200 bg-white text-slate-700 hover:border-teal-600 hover:text-teal-700"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
