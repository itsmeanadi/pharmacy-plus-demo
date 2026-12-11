import { redirect } from "next/navigation";
import { isAuthenticatedAdmin } from "@/lib/auth/session";
import { listCategories } from "@/lib/data/catalogue";
import { AdminSidebar } from "@/components/AdminSidebar";
import { MedicineForm } from "@/components/MedicineForm";

export const dynamic = "force-dynamic";

export default async function NewMedicinePage() {
  const auth = await isAuthenticatedAdmin();
  if (!auth.authenticated) {
    redirect("/admin/login");
  }

  const categories = await listCategories();

  return (
    <div className="min-h-screen bg-stone-50 lg:flex">
      <AdminSidebar email={auth.email} />

      <main className="flex-1 p-5 sm:p-8">
        <h1 className="text-2xl font-extrabold text-slate-900">Add New Medicine</h1>
        <p className="mt-1 text-sm text-slate-600">
          Enter medicine details and store price to publish to your catalogue.
        </p>

        <div className="mt-6">
          <MedicineForm categories={categories} />
        </div>
      </main>
    </div>
  );
}
