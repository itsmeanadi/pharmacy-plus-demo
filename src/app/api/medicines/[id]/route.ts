import { NextResponse } from "next/server";
import { isAuthenticatedAdmin } from "@/lib/auth/session";
import { deleteMedicine, updateMedicine } from "@/lib/data/catalogue";
import { medicineSchema } from "@/lib/validations/medicine";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await isAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = medicineSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }

    const updated = await updateMedicine(id, parsed.data);
    return NextResponse.json({ medicine: updated });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update medicine";
    return NextResponse.json(
      { error: message },
      { status: message === "Medicine not found" ? 404 : 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await isAuthenticatedAdmin();
  if (!auth.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    await deleteMedicine(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete medicine";
    return NextResponse.json(
      { error: message },
      { status: message === "Medicine not found" ? 404 : 500 }
    );
  }
}
