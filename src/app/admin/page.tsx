import Link from "next/link";
import { redirect } from "next/navigation";
import { Pill, Eye, FolderTree, PlusCircle, ArrowRight } from "lucide-react";
import { isAuthenticatedAdmin } from "@/lib/auth/session";
import { listCategories, listMedicines } from "@/lib/data/catalogue";
import { AdminSidebar } from "@/components/AdminSidebar";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const auth = await isAuthenticatedAdmin();
  if (!auth.authenticated) {
    redirect("/admin/login");
  }

  const [medicines, categories] = await Promise.all([
    listMedicines({ includeHidden: true }),
    listCategories(),
  ]);
  const visibleCount = medicines.filter((m) => m.is_visible).length;

  return (
    <div className="min-h-screen bg-stone-50 lg:flex">
      <AdminSidebar email={auth.email} />

      <main className="flex-1 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
              {auth.mode === "supabase" ? "Connected to Supabase" : "Demo Mode"}
            </span>
            <h1 className="mt-1 text-2xl font-extrabold text-slate-900">
              Catalogue Dashboard
            </h1>
          </div>

          <Link
            href="/admin/medicines/new"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            <span>Add Medicine</span>
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center gap-3 text-slate-500">
              <Pill className="h-5 w-5 text-teal-700" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Total Catalogue Items
              </span>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-slate-900">
              {medicines.length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center gap-3 text-slate-500">
              <Eye className="h-5 w-5 text-emerald-600" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Visible to Customers
              </span>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-slate-900">
              {visibleCount}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center gap-3 text-slate-500">
              <FolderTree className="h-5 w-5 text-teal-700" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wider">
                Categories
              </span>
            </div>
            <p className="mt-3 text-3xl font-extrabold text-slate-900">
              {categories.length}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
          <h2 className="text-lg font-bold text-slate-900">Quick Actions</h2>
          <p className="mt-1 text-sm text-slate-600">
            Add new medicines, update prices, or hide items temporarily from the public catalogue.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/admin/medicines"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-teal-600 hover:text-teal-700"
            >
              <span>Manage All Medicines</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/catalogue"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-teal-600 hover:text-teal-700"
            >
              <span>Preview Public Catalogue</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
