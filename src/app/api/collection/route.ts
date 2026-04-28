import { NextResponse } from "next/server";
import { z } from "zod";
import { getCollection, upsertCollectionItem } from "@/lib/db";
import { requireAdminOrThrow } from "@/lib/auth";
import type { CollectionItem } from "@/lib/types";

export const dynamic = "force-dynamic";

const Localized = z.object({ en: z.string(), ar: z.string(), fr: z.string() });

const ItemSchema = z.object({
  id: z.string().min(1),
  title: Localized,
  artist: Localized.optional(),
  year: z.string().optional(),
  category: z.enum(["painting", "object", "manuscript", "personal"]),
  medium: Localized.optional(),
  dimensions: z.string().optional(),
  provenance: Localized.optional(),
  description: Localized,
  estimate: z
    .object({
      low: z.number().nonnegative(),
      high: z.number().nonnegative().optional(),
      currency: z.string().min(3).max(6)
    })
    .optional(),
  image: z.string().url(),
  status: z.enum(["available", "reserved", "sold"]),
  featured: z.boolean().optional(),
  createdAt: z.string().optional()
});

export async function GET() {
  const items = await getCollection();
  return NextResponse.json(items);
}

export async function POST(req: Request) {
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
  const parsed = ItemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_body", details: parsed.error.flatten() },
      { status: 400 }
    );
  }
  const item: CollectionItem = {
    ...parsed.data,
    createdAt: parsed.data.createdAt ?? new Date().toISOString()
  };
  const saved = await upsertCollectionItem(item);
  return NextResponse.json(saved);
}
