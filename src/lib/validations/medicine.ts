import { z } from "zod";

export const medicineSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Medicine name must be at least 2 characters")
    .max(120, "Medicine name is too long"),
  category_id: z.string().trim().min(1, "Please select a category"),
  description: z
    .string()
    .trim()
    .max(400, "Description must be 400 characters or less")
    .optional()
    .or(z.literal("")),
  price: z.coerce
    .number()
    .finite("Price must be a valid number")
    .min(0, "Price cannot be negative")
    .max(999999, "Price is too high"),
  image_url: z
    .string()
    .trim()
    .url("Must be a valid URL")
    .refine(
      (val) => val.startsWith("https://") || val.startsWith("http://"),
      "URL must start with http:// or https://"
    )
    .optional()
    .or(z.literal("")),
  is_visible: z.boolean().default(true),
});

export type MedicineInput = z.infer<typeof medicineSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
