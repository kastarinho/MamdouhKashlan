import { NextResponse } from "next/server";
import { deleteCollectionItem, getCollectionItem } from "@/lib/db";
import { requireAdminOrThrow } from "@/lib/auth";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const item = await getCollectionItem(params.id);
  if (!item) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json(item);
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdminOrThrow();
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  await deleteCollectionItem(params.id);
  return NextResponse.json({ ok: true });
}
