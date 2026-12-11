import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { pharmacy } from "@/lib/pharmacy";

export function UnifiedProfileCard() {
  return (
    <div className="card-lift overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5">
      {/* Soft Mint Header with Circular Portrait */}
      <div className="relative flex flex-col items-center bg-teal-50/70 px-6 pt-8 pb-6">
        <span className="absolute top-3 right-3 rounded-full bg-teal-800/90 px-2.5 py-1 text-[11px] font-semibold text-white">
          {pharmacy.owner.photoBadge}
        </span>
        <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-md">
          <Image
            src={pharmacy.owner.photo}
            alt={pharmacy.owner.photoAlt}
            fill
            sizes="144px"
            className="object-cover object-top transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>

      {/* Name, Role & Status Pill */}
      <div className="px-6 pt-5 pb-6 text-center">
        <h3 className="text-xl font-bold text-slate-900">{pharmacy.pharmacist.name}</h3>
        <p className="mt-1 text-sm font-medium text-slate-500">
          {pharmacy.pharmacist.qualification} • {pharmacy.owner.name}
        </p>

        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Currently Appointed</span>
        </div>

        {/* Key-Value Credentials Rows */}
        <dl className="mt-6 divide-y divide-slate-100 border-t border-slate-100 text-left text-sm">
          <div className="flex items-start justify-between gap-4 py-3">
            <dt className="text-slate-500">Registration No.</dt>
            <dd className="text-right font-semibold text-slate-900">
              {pharmacy.pharmacist.registrationNo}
            </dd>
          </div>

          <div className="flex items-start justify-between gap-4 py-3">
            <dt className="text-slate-500">Registration Authority</dt>
            <dd className="text-right font-semibold text-slate-900">
              {pharmacy.pharmacist.council}
            </dd>
          </div>

          <div className="flex items-start justify-between gap-4 py-3">
            <dt className="text-slate-500">Licence Holder</dt>
            <dd className="text-right font-semibold text-slate-900">
              {pharmacy.licensing.holderName}
            </dd>
          </div>

          <div className="flex items-start justify-between gap-4 py-3">
            <dt className="text-slate-500">Drug Licences</dt>
            <dd className="text-right text-xs font-semibold text-slate-900">
              <span className="block">Form 20: {pharmacy.licensing.form20No}</span>
              <span className="mt-0.5 block">Form 21: {pharmacy.licensing.form21No}</span>
            </dd>
          </div>

          <div className="flex items-start justify-between gap-4 py-3">
            <dt className="text-slate-500">Licence Validity</dt>
            <dd className="text-right font-semibold text-teal-800">
              {pharmacy.licensing.validity}
            </dd>
          </div>
        </dl>

        <p className="mt-4 border-t border-slate-100 pt-3 text-left text-[11px] leading-relaxed text-slate-500">
          {pharmacy.licensing.disclaimer}
        </p>
      </div>
    </div>
  );
}
