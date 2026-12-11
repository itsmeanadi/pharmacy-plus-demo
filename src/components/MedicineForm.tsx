"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Save, ArrowLeft } from "lucide-react";
import type { Category, MedicineWithCategory } from "@/types/database";

interface MedicineFormProps {
  categories: Category[];
  initial?: MedicineWithCategory | null;
}

export function MedicineForm({ categories, initial }: MedicineFormProps) {
  const router = useRouter();
  const isEdit = Boolean(initial);

  const [name, setName] = useState(initial?.name ?? "");
  const [categoryId, setCategoryId] = useState(
    initial?.category_id ?? categories[0]?.id ?? ""
  );
  const [price, setPrice] = useState(initial ? String(initial.price) : "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [isVisible, setIsVisible] = useState(initial?.is_visible ?? true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    try {
      const endpoint = isEdit
        ? `/api/medicines/${initial!.id}`
        : "/api/medicines";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          category_id: categoryId,
          price: Number(price),
          description,
          is_visible: isVisible,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save medicine");
        setSaving(false);
        return;
      }

      router.push("/admin/medicines");
      router.refresh();
    } catch {
      setError("Network error while saving");
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8"
    >
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
        >
          {error}
        </div>
      )}

      <div>
        <label htmlFor="med-name" className="block text-sm font-semibold text-slate-800">
          Medicine / Item Name <span className="text-rose-600">*</span>
        </label>
        <input
          id="med-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Paracetamol 650mg Tablets (Strip of 15)"
          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="med-category" className="block text-sm font-semibold text-slate-800">
            Category <span className="text-rose-600">*</span>
          </label>
          <select
            id="med-category"
            required
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="med-price" className="block text-sm font-semibold text-slate-800">
            Price (₹) <span className="text-rose-600">*</span>
          </label>
          <input
            id="med-price"
            type="number"
            min="0"
            step="0.01"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g. 34"
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="med-desc" className="block text-sm font-semibold text-slate-800">
          Short Description
        </label>
        <textarea
          id="med-desc"
          rows={3}
          maxLength={400}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Brief store note (e.g. Dispensed against valid prescription or everyday usage note)"
          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
        />
      </div>

      <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-stone-50 p-3.5">
        <input
          type="checkbox"
          checked={isVisible}
          onChange={(e) => setIsVisible(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
        />
        <span className="text-sm font-medium text-slate-800">
          Visible on public catalogue
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>{saving ? "Saving..." : isEdit ? "Update Medicine" : "Add Medicine"}</span>
        </button>

        <Link
          href="/admin/medicines"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-stone-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Cancel</span>
        </Link>
      </div>
    </form>
  );
}
