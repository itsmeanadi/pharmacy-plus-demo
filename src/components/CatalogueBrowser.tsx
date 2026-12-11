"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Category, MedicineWithCategory } from "@/types/database";
import { SearchBar } from "./SearchBar";
import { CategoryFilter } from "./CategoryFilter";
import { MedicineCard } from "./MedicineCard";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { pharmacy, getWhatsAppLink } from "@/lib/pharmacy";

interface CatalogueBrowserProps {
  categories: Category[];
  medicines: MedicineWithCategory[];
  initialCategory?: string;
  initialQuery?: string;
  previewLimit?: number;
}

export function CatalogueBrowser({
  categories,
  medicines,
  initialCategory = "all",
  initialQuery = "",
  previewLimit,
}: CatalogueBrowserProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedSlug, setSelectedSlug] = useState(initialCategory);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return medicines.filter((item) => {
      const matchesCategory =
        selectedSlug === "all" || item.category?.slug === selectedSlug;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        (item.description ?? "").toLowerCase().includes(q) ||
        (item.category?.name ?? "").toLowerCase().includes(q)
      );
    });
  }, [medicines, query, selectedSlug]);

  const displayed = useMemo(() => {
    if (!previewLimit || query.trim() || selectedSlug !== "all") {
      return filtered;
    }
    return filtered.slice(0, previewLimit);
  }, [filtered, previewLimit, query, selectedSlug]);

  const hasMoreInPreview = displayed.length < filtered.length;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-6">
        <SearchBar value={query} onChange={setQuery} />
        <div className="mt-4">
          <CategoryFilter
            categories={categories}
            selectedSlug={selectedSlug}
            onSelect={setSelectedSlug}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
        <p>
          Showing <span className="font-bold text-slate-900">{displayed.length}</span>{" "}
          {hasMoreInPreview ? `of ${filtered.length} ` : ""}
          {displayed.length === 1 ? "item" : "items"}
        </p>
        <p className="text-xs text-slate-500">
          Indicative store prices shown. Confirm availability with our counter before visiting.
        </p>
      </div>

      {displayed.length > 0 ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {displayed.map((med) => (
              <MedicineCard key={med.id} medicine={med} />
            ))}
          </div>
          {hasMoreInPreview && (
            <div className="pt-2 text-center">
              <Link
                href="/catalogue"
                className="btn-sheen inline-flex items-center gap-2 rounded-xl border border-teal-200 bg-white px-5 py-3 text-sm font-bold text-teal-800 shadow-2xs hover:bg-teal-50"
              >
                <span>View All {filtered.length} Items in Catalogue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-bold text-slate-900">
            No matching items found in our online list
          </p>
          <p className="mt-2 text-sm text-slate-600">
            We stock many more medicines at our counter. Call or WhatsApp us directly to check availability.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              href={pharmacy.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {pharmacy.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppLink(
                query
                  ? `Hello! I searched for "${query}" on your website. Is it available at your store?`
                  : undefined
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
