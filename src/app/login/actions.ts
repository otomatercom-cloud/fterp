"use server";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { z } from "zod";
import { odooLogin, OdooError } from "@/lib/odoo/client";
import { portalProfile } from "@/lib/odoo/leads";
import { loadProfile } from "@/lib/auth/odoo-profile";
import { createSession, destroySession, switchCompany } from "@/lib/auth/session";

const schema = z.object({ login: z.string().trim().min(1, "Login is required").max(128), password: z.string().min(1, "Password is required").max(256) });

// Brute-force guard (per login + client IP, in memory: resets on restart; Odoo itself has no throttle on /web/session/authenticate).
const attempts = new Map<string, { n: number; first: number }>();
const WINDOW = 15 * 60_000, MAX_TRIES = 8;
function throttled(key: string, fail?: boolean): boolean {
  const now = Date.now();
  for (const [k, v] of attempts) if (now - v.first > WINDOW) attempts.delete(k);
  const a = attempts.get(key);
  if (fail) attempts.set(key, a ? { n: a.n + 1, first: a.first } : { n: 1, first: now });
  return (attempts.get(key)?.n ?? 0) >= MAX_TRIES;
}

export type LoginState = { error?: string };

export async function loginAction(_: LoginState, fd: FormData): Promise<LoginState> {
  const parsed = schema.safeParse({ login: fd.get("login"), password: fd.get("password") });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const tkey = `${parsed.data.login.toLowerCase()}|${ip}`;
  if (throttled(tkey)) return { error: "Too many failed attempts. Try again in 15 minutes." };
  try {
    const o = await odooLogin(parsed.data.login, parsed.data.password);
    // Customer portal users have no access to staff profile data; the addon tells us who they are.
    const portal = await portalProfile(o.sessionId).catch(() => null);
    const p = portal?.portal
      ? { companies: [{ id: portal.company_id, name: portal.company_name }], companyId: portal.company_id, groups: ["base.group_portal"] }
      : portal?.groups?.length
        ? { companies: portal.companies, companyId: portal.company_id, groups: portal.groups }
        : await loadProfile(o.sessionId, o.uid);
    attempts.delete(tkey);
    await createSession({ sessionId: o.sessionId, uid: o.uid, name: o.name, ...p });
  } catch (e) {
    if (e instanceof OdooError && e.code === "auth") throttled(tkey, true);
    if (e instanceof OdooError) return { error: e.code === "auth" ? "Invalid login or password" : e.code === "network" || e.code === "timeout" ? "Odoo is unreachable. Check ODOO_BASE_URL and try again." : (console.error("[login] odoo error:", e.code, e.message), `Sign-in failed (${e.message.slice(0, 120)}). Contact your administrator.`) };
    console.error("[login] unexpected error:", e);
    return { error: `Sign-in failed (${e instanceof Error ? e.message : "unknown"}). Check server logs.` };
  }
  redirect("/");
}

export async function logoutAction() {
  await destroySession();
  redirect("/login");
}

export async function switchCompanyAction(fd: FormData) {
  await switchCompany(Number(fd.get("companyId")));
  redirect("/");
}
