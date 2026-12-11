import type { Metadata } from "next";
import { pharmacy } from "@/lib/pharmacy";
import { listCategories, listMedicines } from "@/lib/data/catalogue";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
import { PrescriptionEnquiryBanner } from "@/components/PrescriptionEnquiryBanner";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Medicine Catalogue | ${pharmacy.name}`,
  description: `Search medicines and healthcare essentials stocked at ${pharmacy.name} and enquire directly on WhatsApp or phone.`,
};

export default async function CataloguePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;
  const [categories, medicines] = await Promise.all([
    listCategories(),
    listMedicines(),
  ]);

  return (
    <div className="bg-stone-50 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
            Searchable Store Catalogue
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Medicines &amp; Healthcare Essentials
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Search by medicine name or filter by category. Tap <strong>Enquire on WhatsApp</strong> on any item to confirm in-store availability before visiting.
          </p>
        </div>

        <div className="mt-8">
          <CatalogueBrowser
            categories={categories}
            medicines={medicines}
            initialCategory={params.category ?? "all"}
            initialQuery={params.q ?? ""}
          />
        </div>
      </div>

      <PrescriptionEnquiryBanner />
    </div>
  );
}
