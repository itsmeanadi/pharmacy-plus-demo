import { NextResponse } from "next/server";
import { isAuthenticatedAdmin } from "@/lib/auth/session";
import { createMedicine, listMedicines } from "@/lib/data/catalogue";
import { medicineSchema } from "@/lib/validations/medicine";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? undefined;
  const categorySlug = searchParams.get("category") ?? undefined;
  const includeHidden = searchParams.get("all") === "1";

  if (includeHidden) {
    const auth = await isAuthenticatedAdmin();
    if (!auth.authenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const medicines = await listMedicines({
    includeHidden,
    query,
    categorySlug,
  });

  return NextResponse.json({ medicines });
}

export async function POST(request: Request) {
  const auth = await isAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = medicineSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }

    const created = await createMedicine(parsed.data);
    return NextResponse.json({ medicine: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create medicine" },
      { status: 500 }
    );
  }
}
