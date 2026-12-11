import { notFound, redirect } from "next/navigation";
import { isAuthenticatedAdmin } from "@/lib/auth/session";
import { getMedicineById, listCategories } from "@/lib/data/catalogue";
import { AdminSidebar } from "@/components/AdminSidebar";
import { MedicineForm } from "@/components/MedicineForm";

export const dynamic = "force-dynamic";

export default async function EditMedicinePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const auth = await isAuthenticatedAdmin();
  if (!auth.authenticated) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const [medicine, categories] = await Promise.all([
    getMedicineById(id),
    listCategories(),
  ]);

  if (!medicine) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-stone-50 lg:flex">
      <AdminSidebar email={auth.email} />

      <main className="flex-1 p-5 sm:p-8">
        <h1 className="text-2xl font-extrabold text-slate-900">Edit Medicine</h1>
        <p className="mt-1 text-sm text-slate-600">
          Update medicine name, category, description, price, or visibility.
        </p>

        <div className="mt-6">
          <MedicineForm categories={categories} initial={medicine} />
        </div>
      </main>
    </div>
  );
}
