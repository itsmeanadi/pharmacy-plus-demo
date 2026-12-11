import { MessageCircle, Phone } from "lucide-react";
import type { MedicineWithCategory } from "@/types/database";
import { getWhatsAppLink, pharmacy } from "@/lib/pharmacy";
import { CategoryIcon } from "./CategoryIcon";

export function MedicineCard({ medicine }: { medicine: MedicineWithCategory }) {
  const enquiryUrl = getWhatsAppLink(
    `Hello! I saw "${medicine.name}" (₹${medicine.price.toFixed(
      2
    )}) on your website catalogue. Is it currently available in-store?`
  );

  return (
    <article className="card-lift flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5">
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800 ring-1 ring-teal-200/60">
            <CategoryIcon slug={medicine.category?.slug} className="h-3.5 w-3.5" />
            <span>{medicine.category?.name ?? "General"}</span>
          </span>
          <span className="shrink-0 rounded-lg bg-stone-100 px-2.5 py-1 text-base font-extrabold text-slate-900">
            ₹{medicine.price.toFixed(0)}
          </span>
        </div>

        <h3 className="mt-3 text-base font-bold leading-snug text-slate-900">
          {medicine.name}
        </h3>

        {medicine.description && (
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {medicine.description}
          </p>
        )}
      </div>

      <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
        <a
          href={enquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-sheen inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Enquire on WhatsApp</span>
        </a>
        <a
          href={pharmacy.phoneHref}
          aria-label={`Call store about ${medicine.name}`}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:border-teal-600 hover:text-teal-700"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
