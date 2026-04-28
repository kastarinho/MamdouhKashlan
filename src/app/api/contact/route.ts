import { NextResponse } from "next/server";
import { z } from "zod";
import { addInquiry } from "@/lib/db";

const Body = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().max(50).optional().or(z.literal("")),
  subject: z.string().min(2).max(200),
  message: z.string().min(5).max(4000),
  type: z.enum(["collector", "gallery", "buyer", "press", "family"]),
  whatsapp: z.boolean().optional()
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }
  const parsed = Body.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }
  const data = parsed.data;
  await addInquiry({
    id: `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    name: data.name.trim(),
    email: data.email.trim(),
    phone: data.phone?.trim() || undefined,
    subject: data.subject.trim(),
    message: data.message.trim(),
    type: data.type,
    whatsapp: !!data.whatsapp,
    createdAt: new Date().toISOString(),
    read: false
  });
  return NextResponse.json({ ok: true });
}
