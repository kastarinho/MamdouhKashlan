import { NextResponse } from "next/server";
import { z } from "zod";
import { deleteInquiry, markInquiryRead } from "@/lib/db";
import { requireAdminOrThrow } from "@/lib/auth";

const PatchBody = z.object({ read: z.boolean() });

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    await requireAdminOrThrow();
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }
  const parsed = PatchBody.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  await markInquiryRead(params.id, parsed.data.read);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  try {
    await requireAdminOrThrow();
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  await deleteInquiry(params.id);
  return NextResponse.json({ ok: true });
}
