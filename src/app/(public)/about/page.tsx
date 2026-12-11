import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { pharmacy } from "@/lib/pharmacy";
import { UnifiedProfileCard } from "@/components/UnifiedProfileCard";
import { PrescriptionEnquiryBanner } from "@/components/PrescriptionEnquiryBanner";

export const metadata: Metadata = {
  title: `About & Store Credentials | ${pharmacy.name}`,
  description: `Learn about ${pharmacy.name}, our registered pharmacist, and owner-supplied Drug & Cosmetic licence details.`,
};

export default function AboutPage() {
  return (
    <div className="bg-stone-50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <UnifiedProfileCard />
          </div>

          <div className="flex flex-col lg:col-span-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
                About Your Store
              </span>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {pharmacy.about.heading}
              </h1>

              <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
                {pharmacy.about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <ul className="mt-7 grid flex-1 grid-cols-1 gap-4 sm:auto-rows-fr sm:grid-cols-2">
              {pharmacy.about.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="card-lift flex h-full items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-6"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100/80 text-teal-700">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold leading-relaxed text-slate-800 sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <PrescriptionEnquiryBanner />
    </div>
  );
}
