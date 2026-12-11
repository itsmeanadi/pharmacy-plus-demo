"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, MessageCircle, ArrowRight } from "lucide-react";
import type { MedicineWithCategory } from "@/types/database";
import { getWhatsAppLink } from "@/lib/pharmacy";
import { CategoryIcon } from "./CategoryIcon";

const quickChips = ["Paracetamol", "Vitamin D3", "BP Monitor", "Metformin"];

export function HeroQuickSearch({
  medicines,
}: {
  medicines: MedicineWithCategory[];
}) {
  const [query, setQuery] = useState("");

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return medicines
      .filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          (m.category?.name ?? "").toLowerCase().includes(q)
      )
      .slice(0, 4);
  }, [medicines, query]);

  return (
    <div className="hero-stagger-4 mt-5 rounded-2xl border border-slate-200 bg-white p-3 shadow-md shadow-slate-900/5">
      <div className="relative flex items-center gap-2">
        <Search
          className="pointer-events-none absolute left-3.5 h-4 w-4 text-teal-700"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search medicine or device (e.g. Paracetamol, BP Monitor)..."
          aria-label="Quick search medicine catalogue"
          className="w-full rounded-xl border border-slate-200 bg-stone-50 py-2.5 pr-3 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none"
        />
        <Link
          href={query ? `/catalogue?q=${encodeURIComponent(query)}` : "/catalogue"}
          className="btn-sheen inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800"
        >
          <span>Search</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Quick Chips */}
      {!query && (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 px-1">
          <span className="text-[11px] font-semibold text-slate-400">Try:</span>
          {quickChips.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setQuery(chip)}
              className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 transition-colors hover:bg-teal-50 hover:text-teal-800"
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      {/* Instant Live Results */}
      {query && (
        <div className="mt-2.5 divide-y divide-slate-100 rounded-xl border border-slate-100 bg-stone-50/70">
          {matches.length > 0 ? (
            matches.map((med) => (
              <div
                key={med.id}
                className="flex items-center justify-between gap-3 px-3 py-2.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-900">
                    {med.name}
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-slate-500">
                    <CategoryIcon slug={med.category?.slug} className="h-3 w-3 text-teal-700" />
                    <span>{med.category?.name ?? "General"}</span>
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2.5">
                  <span className="text-sm font-extrabold text-slate-900">
                    ₹{med.price.toFixed(0)}
                  </span>
                  <a
                    href={getWhatsAppLink(
                      `Hello! I searched "${med.name}" (₹${med.price.toFixed(
                        0
                      )}) on your website. Is it available?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ask</span>
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className="flex items-center justify-between gap-3 px-3 py-2.5 text-xs text-slate-600">
              <span>Not listed online? Ask our counter directly.</span>
              <a
                href={getWhatsAppLink(
                  `Hello! Is "${query}" available at your store?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-emerald-700 hover:underline"
              >
                WhatsApp Counter →
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
