import type { Category, Medicine, MedicineWithCategory } from "@/types/database";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { MedicineInput } from "@/lib/validations/medicine";

const SEED_CATEGORIES: Category[] = [
  { id: "cat-1", name: "Prescription & Chronic Care", slug: "prescription-chronic-care" },
  { id: "cat-2", name: "Fever, Pain & First Aid", slug: "fever-pain-first-aid" },
  { id: "cat-3", name: "Vitamins & Nutrition", slug: "vitamins-nutrition" },
  { id: "cat-4", name: "Personal & Skin Care", slug: "personal-skin-care" },
  { id: "cat-5", name: "Mother & Baby Care", slug: "mother-baby-care" },
  { id: "cat-6", name: "Home Health Devices", slug: "home-health-devices" },
];

const SEED_MEDICINES: Medicine[] = [
  {
    id: "med-1",
    name: "Paracetamol 650mg Tablets (Strip of 15)",
    category_id: "cat-2",
    description: "Fever and mild-to-moderate pain relief. Check dosage with our pharmacist.",
    price: 34,
    image_url: null,
    is_visible: true,
  },
  {
    id: "med-2",
    name: "Metformin 500mg SR Tablets (Strip of 15)",
    category_id: "cat-1",
    description: "Doctor-prescribed blood sugar management medicine. Dispensed against valid prescription.",
    price: 48,
    image_url: null,
    is_visible: true,
  },
  {
    id: "med-3",
    name: "Amlodipine 5mg Tablets (Strip of 15)",
    category_id: "cat-1",
    description: "Prescribed blood pressure management formulation. Available at our counter.",
    price: 42,
    image_url: null,
    is_visible: true,
  },
  {
    id: "med-4",
    name: "ORS Electrolyte Powder Sachet (21.8g)",
    category_id: "cat-2",
    description: "WHO-formula oral rehydration salts for dehydration and summer recovery.",
    price: 22,
    image_url: null,
    is_visible: true,
  },
  {
    id: "med-5",
    name: "Antiseptic Liquid Solution (250ml)",
    category_id: "cat-2",
    description: "Everyday first-aid antiseptic for minor cuts, scrapes, and hygiene.",
    price: 135,
    image_url: null,
    is_visible: true,
  },
  {
    id: "med-6",
    name: "Vitamin D3 60,000 IU Softgel Capsules (4s)",
    category_id: "cat-3",
    description: "Weekly bone and immunity support supplement as advised by your doctor.",
    price: 145,
    image_url: null,
    is_visible: true,
  },
  {
    id: "med-7",
    name: "Daily Multivitamin & Zinc Tablets (Pack of 30)",
    category_id: "cat-3",
    description: "Balanced daily micronutrients for energy and general wellness.",
    price: 240,
    image_url: null,
    is_visible: true,
  },
  {
    id: "med-8",
    name: "Gentle Medicated Skin Cleanser (125ml)",
    category_id: "cat-4",
    description: "Soap-free pH-balanced cleanser suitable for sensitive skin.",
    price: 320,
    image_url: null,
    is_visible: true,
  },
  {
    id: "med-9",
    name: "SPF 50 Matte Sunscreen Gel (50g)",
    category_id: "cat-4",
    description: "Broad-spectrum daily sun protection recommended by dermatologists.",
    price: 460,
    image_url: null,
    is_visible: true,
  },
  {
    id: "med-10",
    name: "Digital Upper-Arm BP Monitor",
    category_id: "cat-6",
    description: "Easy one-touch home blood pressure monitor with memory readout.",
    price: 1850,
    image_url: null,
    is_visible: true,
  },
  {
    id: "med-11",
    name: "Digital Clinical Thermometer",
    category_id: "cat-6",
    description: "Fast, accurate fever thermometer with flexible tip and beep alert.",
    price: 210,
    image_url: null,
    is_visible: true,
  },
  {
    id: "med-12",
    name: "Gentle Baby Moisturising Lotion (200ml)",
    category_id: "cat-5",
    description: "Mild, dermatologically tested daily moisturiser for infant skin.",
    price: 265,
    image_url: null,
    is_visible: true,
  },
];

// In-memory demo store so Add/Edit/Delete works live during a demo session
const globalForDemo = globalThis as unknown as {
  __pharmacyPlusMedicines?: Medicine[];
};

function getDemoMedicines(): Medicine[] {
  if (!globalForDemo.__pharmacyPlusMedicines) {
    globalForDemo.__pharmacyPlusMedicines = SEED_MEDICINES.map((m) => ({ ...m }));
  }
  return globalForDemo.__pharmacyPlusMedicines;
}

export async function listCategories(): Promise<Category[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("categories")
      .select("id, name, slug")
      .order("name");
    if (!error && data) return data;
  }
  return SEED_CATEGORIES;
}

export async function listMedicines(options?: {
  includeHidden?: boolean;
  query?: string;
  categorySlug?: string;
}): Promise<MedicineWithCategory[]> {
  const categories = await listCategories();
  const catById = new Map(categories.map((c) => [c.id, c]));

  let items: Medicine[] = [];

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    let req = supabase
      .from("medicines")
      .select("id, name, category_id, description, price, image_url, is_visible, created_at, updated_at")
      .order("name");

    if (!options?.includeHidden) {
      req = req.eq("is_visible", true);
    }

    const { data, error } = await req;
    if (!error && data) {
      items = data.map((row) => ({ ...row, price: Number(row.price) }));
    }
  } else {
    items = getDemoMedicines().filter((m) =>
      options?.includeHidden ? true : m.is_visible
    );
  }

  let enriched: MedicineWithCategory[] = items.map((m) => ({
    ...m,
    category: catById.get(m.category_id),
  }));

  if (options?.categorySlug && options.categorySlug !== "all") {
    enriched = enriched.filter((m) => m.category?.slug === options.categorySlug);
  }

  if (options?.query && options.query.trim()) {
    const q = options.query.trim().toLowerCase();
    enriched = enriched.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        (m.description ?? "").toLowerCase().includes(q) ||
        (m.category?.name ?? "").toLowerCase().includes(q)
    );
  }

  return enriched;
}

export async function getMedicineById(id: string): Promise<MedicineWithCategory | null> {
  const all = await listMedicines({ includeHidden: true });
  return all.find((m) => m.id === id) ?? null;
}

export async function createMedicine(input: MedicineInput): Promise<Medicine> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("medicines")
      .insert({
        name: input.name,
        category_id: input.category_id,
        description: input.description || null,
        price: input.price,
        image_url: input.image_url || null,
        is_visible: input.is_visible,
      })
      .select()
      .single();

    if (error || !data) {
      throw new Error(error?.message || "Failed to create medicine");
    }
    return { ...data, price: Number(data.price) };
  }

  const demoList = getDemoMedicines();
  const created: Medicine = {
    id: `med-${Date.now()}`,
    name: input.name,
    category_id: input.category_id,
    description: input.description || null,
    price: input.price,
    image_url: input.image_url || null,
    is_visible: input.is_visible,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  demoList.unshift(created);
  return created;
}

export async function updateMedicine(id: string, input: MedicineInput): Promise<Medicine> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("medicines")
      .update({
        name: input.name,
        category_id: input.category_id,
        description: input.description || null,
        price: input.price,
        image_url: input.image_url || null,
        is_visible: input.is_visible,
      })
      .eq("id", id)
      .select()
      .single();

    if (error || !data) {
      throw new Error(error?.message || "Failed to update medicine");
    }
    return { ...data, price: Number(data.price) };
  }

  const demoList = getDemoMedicines();
  const idx = demoList.findIndex((m) => m.id === id);
  if (idx === -1) throw new Error("Medicine not found");
  const updated: Medicine = {
    ...demoList[idx],
    name: input.name,
    category_id: input.category_id,
    description: input.description || null,
    price: input.price,
    image_url: input.image_url || null,
    is_visible: input.is_visible,
    updated_at: new Date().toISOString(),
  };
  demoList[idx] = updated;
  return updated;
}

export async function deleteMedicine(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.from("medicines").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }

  const demoList = getDemoMedicines();
  const idx = demoList.findIndex((m) => m.id === id);
  if (idx === -1) throw new Error("Medicine not found");
  demoList.splice(idx, 1);
}
