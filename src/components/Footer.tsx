import Link from "next/link";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { pharmacy, getWhatsAppLink } from "@/lib/pharmacy";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white"
                aria-hidden="true"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="9.5" y="4" width="5" height="16" rx="1.2" />
                  <rect x="4" y="9.5" width="16" height="5" rx="1.2" />
                </svg>
              </span>
              <div>
                <p className="text-base font-bold text-white">{pharmacy.name}</p>
                <p className="text-xs text-teal-400">{pharmacy.shortName}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {pharmacy.tagline}. Browse our store catalogue and reach our counter directly before visiting.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
              <Link href="/catalogue" className="text-teal-400 hover:underline">
                Browse Catalogue
              </Link>
              <Link href="/about" className="text-slate-400 hover:text-white">
                About &amp; Licence
              </Link>
              <Link href="/contact" className="text-slate-400 hover:text-white">
                Contact &amp; Map
              </Link>
            </div>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact &amp; Hours
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <span>
                  {pharmacy.addressLine1}, {pharmacy.addressLine2}, {pharmacy.cityStatePin}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <a href={pharmacy.phoneHref} className="hover:text-white">
                  {pharmacy.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp Store Desk
                </a>
              </li>
              <li className="pt-1 text-xs text-slate-400">
                {pharmacy.openingHours.days}: {pharmacy.openingHours.hours}
              </li>
            </ul>
          </div>

          {/* Licence Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Business &amp; Licence Info
            </h3>
            <dl className="mt-4 space-y-2 text-xs text-slate-400">
              <div>
                <dt className="font-semibold text-slate-300">Licence Holder</dt>
                <dd>{pharmacy.licensing.holderName}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-300">Drug &amp; Cosmetic Licences</dt>
                <dd>
                  Form 20: {pharmacy.licensing.form20No} • Form 21: {pharmacy.licensing.form21No}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-300">Registered Pharmacist</dt>
                <dd>
                  {pharmacy.pharmacist.name} ({pharmacy.pharmacist.qualification}) |{" "}
                  {pharmacy.pharmacist.registrationNo}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <div className="flex items-center gap-3">
            <p>&copy; {currentYear} {pharmacy.name}. All rights reserved.</p>
            <span className="text-slate-700" aria-hidden="true">•</span>
            <Link
              href="/admin"
              className="text-slate-500 transition-colors hover:text-slate-300"
            >
              Staff Portal
            </Link>
          </div>
          <p className="text-center sm:text-right">
            Catalogue &amp; enquiry website only. No online medicine sales, prescription upload, or delivery.
          </p>
        </div>
      </div>
    </footer>
  );
}
