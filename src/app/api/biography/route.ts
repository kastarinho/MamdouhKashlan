import { NextResponse } from "next/server";
import { z } from "zod";
import { getBiography, saveBiography } from "@/lib/db";
import { requireAdminOrThrow } from "@/lib/auth";

export const dynamic = "force-dynamic";

const Localized = z.object({ en: z.string(), ar: z.string(), fr: z.string() });

const Schema = z.object({
  lead: Localized,
  sections: z.array(
    z.object({
      id: z.string().min(1),
      heading: Localized,
      body: Localized
    })
  )
});

export async function GET() {
  const bio = await getBiography();
  return NextResponse.json(bio);
}

export async function PUT(req: Request) {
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
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_body", details: parsed.error.flatten() },
      { status: 400 }
    );
  }
  await saveBiography(parsed.data);
  return NextResponse.json({ ok: true });
}
