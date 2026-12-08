import { NextResponse } from "next/server";
import { serviceHealth } from "@/lib/odoo/client";

export async function GET() {
  const h = await serviceHealth();
  return NextResponse.json({ ok: h.ok }, { status: h.ok ? 200 : 503 });
}
