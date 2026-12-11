import type { Metadata } from "next";
import { Phone, MessageCircle, MapPin, Clock, Mail, ExternalLink } from "lucide-react";
import { pharmacy, getWhatsAppLink } from "@/lib/pharmacy";

export const metadata: Metadata = {
  title: `Contact & Store Location | ${pharmacy.name}`,
  description: `Call, WhatsApp, or visit ${pharmacy.name}. View opening hours, address, and Google Maps directions.`,
};

export default function ContactPage() {
  return (
    <div className="bg-stone-50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
            Visit or Reach Out
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Contact &amp; Store Location
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Call, message on WhatsApp, or follow the map below to visit {pharmacy.name} in person.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <h2 className="text-lg font-bold text-slate-900">{pharmacy.name}</h2>
            <p className="mt-1 text-sm font-medium text-teal-700">{pharmacy.owner.name}</p>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Store Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-800">
                    {pharmacy.addressLine1}
                  </p>
                  <p className="text-sm text-slate-600">{pharmacy.addressLine2}</p>
                  <p className="text-sm text-slate-600">{pharmacy.cityStatePin}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Opening Hours
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-800">
                    {pharmacy.openingHours.days}: {pharmacy.openingHours.hours}
                  </p>
                  <p className="text-xs text-slate-600">{pharmacy.openingHours.closedOn}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Phone
                  </p>
                  <a
                    href={pharmacy.phoneHref}
                    className="mt-0.5 block text-sm font-bold text-teal-700 hover:underline"
                  >
                    {pharmacy.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${pharmacy.email}`}
                    className="mt-0.5 block text-sm font-medium text-slate-800 hover:text-teal-700 hover:underline"
                  >
                    {pharmacy.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={pharmacy.phoneHref}
                className="btn-sheen inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white hover:bg-teal-800"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Store</span>
              </a>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-7">
            <div className="relative min-h-[360px] flex-1 bg-slate-100">
              <iframe
                src={pharmacy.mapEmbedUrl}
                title={`Map location for ${pharmacy.name}`}
                className="h-full min-h-[360px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3.5">
              <span className="text-xs font-medium text-slate-600">
                Replace with your exact Google Maps pin during setup
              </span>
              <a
                href={pharmacy.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:underline"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
