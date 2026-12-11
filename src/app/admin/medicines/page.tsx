import Link from "next/link";
import { redirect } from "next/navigation";
import { PlusCircle } from "lucide-react";
import { isAuthenticatedAdmin } from "@/lib/auth/session";
import { listMedicines } from "@/lib/data/catalogue";
import { AdminSidebar } from "@/components/AdminSidebar";
import { AdminMedicinesTable } from "@/components/AdminMedicinesTable";

export const dynamic = "force-dynamic";

export default async function AdminMedicinesPage() {
  const auth = await isAuthenticatedAdmin();
  if (!auth.authenticated) {
    redirect("/admin/login");
  }

  const medicines = await listMedicines({ includeHidden: true });

  return (
    <div className="min-h-screen bg-stone-50 lg:flex">
      <AdminSidebar email={auth.email} />

      <main className="flex-1 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Manage Medicines
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Add, edit, hide, or remove items from your store&apos;s public catalogue.
            </p>
          </div>

          <Link
            href="/admin/medicines/new"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            <span>Add Medicine</span>
          </Link>
        </div>

        <div className="mt-6">
          <AdminMedicinesTable medicines={medicines} />
        </div>
      </main>
    </div>
  );
}
