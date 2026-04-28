import { NextResponse } from "next/server";
import { getInquiries } from "@/lib/db";
import { requireAdminOrThrow } from "@/lib/auth";

export async function GET() {
  try {
    await requireAdminOrThrow();
  } catch {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const inquiries = await getInquiries();
  return NextResponse.json(inquiries);
}
