export interface Category {
  id: string;
  name: string;
  slug: string;
  created_at?: string;
}

export interface Medicine {
  id: string;
  name: string;
  category_id: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_visible: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface MedicineWithCategory extends Medicine {
  category?: Category;
}
