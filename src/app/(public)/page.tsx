import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Store,
  ArrowRight,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";
import { pharmacy, getWhatsAppLink } from "@/lib/pharmacy";
import { listCategories, listMedicines } from "@/lib/data/catalogue";
import { UnifiedProfileCard } from "@/components/UnifiedProfileCard";
import { HeroQuickSearch } from "@/components/HeroQuickSearch";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
import { PrescriptionEnquiryBanner } from "@/components/PrescriptionEnquiryBanner";
import { CategoryIcon } from "@/components/CategoryIcon";

export const dynamic = "force-dynamic";

const marqueeItems = [
  "Live Searchable Medicine Catalogue",
  "Transparent Store Prices",
  "Staff Admin Dashboard",
  "1-Tap WhatsApp Availability Check",
  "Qualified Registered Pharmacist",
  "Genuine Authorised Stock",
];

export default async function HomePage() {
  const [categories, medicines] = await Promise.all([
    listCategories(),
    listMedicines(),
  ]);

  const countByCategory = new Map<string, number>();
  medicines.forEach((m) => {
    countByCategory.set(m.category_id, (countByCategory.get(m.category_id) ?? 0) + 1);
  });

  return (
    <>
      {/* Hero Section with Built-in Live Medicine Search */}
      <section className="relative overflow-hidden bg-stone-50 pt-4 pb-6 sm:pt-6 sm:pb-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Content + Live Quick Search */}
            <div className="lg:col-span-6">
              <div className="hero-stagger-1 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-teal-800 shadow-2xs sm:text-sm">
                <span className="relative flex h-2 w-2 text-emerald-500">
                  <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>{pharmacy.heroBadge}</span>
              </div>

              <h1 className="hero-stagger-2 mt-3.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-[2.45rem] lg:leading-tight">
                {pharmacy.name}
              </h1>

              <p className="hero-stagger-3 mt-2 text-base font-semibold text-teal-700 sm:text-lg">
                {pharmacy.tagline}
              </p>

              <p className="hero-stagger-3 mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
                {pharmacy.description}
              </p>

              {/* Interactive Live Medicine Search right inside Hero */}
              <HeroQuickSearch medicines={medicines} />

              {/* Secondary Direct Contact Row */}
              <div className="hero-stagger-4 mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold">
                <a
                  href={pharmacy.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 hover:border-teal-600 hover:text-teal-700"
                >
                  <Phone className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                  <span>Call {pharmacy.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-100"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp Store Desk</span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-slate-500">
                  <Clock className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                  <span>{pharmacy.openingHours.hours}</span>
                </span>
              </div>
            </div>

            {/* Right Shop Photo + Live Catalogue Summary */}
            <div className="hero-stagger-4 relative lg:col-span-6">
              <div className="card-lift overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={pharmacy.shopPhoto.src}
                    alt={pharmacy.shopPhoto.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <span className="animate-float-slow absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-white shadow-md backdrop-blur-md">
                    <Store className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
                    <span>{pharmacy.shopPhoto.badge}</span>
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-900 shadow-md backdrop-blur-sm">
                    {medicines.length} Items Listed Online
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 px-3 py-3">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{pharmacy.owner.name}</p>
                    <p className="text-xs text-slate-600">{pharmacy.owner.role}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200/70">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    <span>{pharmacy.landmark}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Marquee */}
        <div className="marquee-wrapper relative mt-8 border-y border-slate-200 bg-white py-3">
          <div className="animate-marquee items-center gap-8 text-xs font-semibold uppercase tracking-widest text-teal-800/80 sm:text-sm">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className="flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-teal-600" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Category Grid (With Live Item Counts) */}
      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
                Organised Departments
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Browse by Category
              </h2>
            </div>
            <Link
              href="/catalogue"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:underline"
            >
              <span>Open Full Catalogue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
            {categories.map((cat) => {
              const count = countByCategory.get(cat.id) ?? 0;
              return (
                <Link
                  key={cat.id}
                  href={`/catalogue?category=${cat.slug}`}
                  className="card-lift group flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-stone-50/70 p-3 hover:border-teal-500 hover:bg-white sm:rounded-2xl sm:p-5"
                >
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-teal-700 ring-1 ring-slate-200/80 transition-colors group-hover:bg-teal-700 group-hover:text-white sm:h-11 sm:w-11 sm:rounded-xl">
                      <CategoryIcon slug={cat.slug} className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate text-xs font-bold text-slate-900 sm:text-base">
                        {cat.name}
                      </h3>
                      <p className="text-[11px] font-medium text-slate-500 sm:text-xs">
                        {count} {count === 1 ? "item" : "items"}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-teal-700 sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Live Catalogue Right on Home Page */}
      <section className="border-t border-slate-200/70 bg-stone-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-700">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Interactive Store Catalogue</span>
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Search Medicines &amp; Check Store Prices
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Filter by category or type any medicine name below. Every item links directly to our WhatsApp counter.
              </p>
            </div>
            <Link
              href="/catalogue"
              className="btn-sheen inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800"
            >
              <span>Dedicated Catalogue Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8">
            <CatalogueBrowser
              categories={categories}
              medicines={medicines}
              previewLimit={3}
            />
          </div>
        </div>
      </section>

      {/* About & Unified Licence Card */}
      <section className="bg-white py-14 sm:py-16">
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
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {pharmacy.about.heading}
                </h2>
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
                    className="card-lift flex h-full items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-stone-50 p-6"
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
      </section>

      {/* Prescription Enquiry Banner */}
      <PrescriptionEnquiryBanner />
    </>
  );
}
