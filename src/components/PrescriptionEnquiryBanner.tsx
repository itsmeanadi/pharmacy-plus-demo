import { Phone, MessageCircle, FileText } from "lucide-react";
import { pharmacy, getWhatsAppLink } from "@/lib/pharmacy";

export function PrescriptionEnquiryBanner() {
  const rxWhatsApp = getWhatsAppLink(
    "Hello! I have a doctor's prescription and would like to check if the medicines are available at your counter before visiting."
  );

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Prescription Enquiry</span>
            </div>
            <h2 className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl">
              Have a Doctor&apos;s Prescription? Check Availability Before You Visit
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Call or message our counter directly to confirm if your prescribed medicines are in stock. Please bring your original prescription when visiting {pharmacy.name}, as we do not collect or process prescriptions online.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={pharmacy.phoneHref}
              className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-800"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Counter</span>
            </a>
            <a
              href={rxWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
