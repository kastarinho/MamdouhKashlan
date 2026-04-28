import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { getAdmin } from "@/lib/db";
import { createSession } from "@/lib/auth";

const Body = z.object({
  email: z.string().email(),
  password: z.string().min(1)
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

  const admin = await getAdmin();
  if (!admin) {
    return NextResponse.json({ error: "no_admin_seeded" }, { status: 401 });
  }
  if (parsed.data.email.toLowerCase() !== admin.email.toLowerCase()) {
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }
  const ok = await bcrypt.compare(parsed.data.password, admin.passwordHash);
  if (!ok) {
    return NextResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }
  await createSession(admin.email);
  return NextResponse.json({ ok: true });
}
