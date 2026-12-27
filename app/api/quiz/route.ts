import { after, NextResponse } from "next/server";
import { ATTRIBUTION_KEYS } from "@/lib/attribution";
import {
  declineReason, isEmail, isUsPhone, isZip,
  PACK_OPTIONS, RADIUS, REVENUE, TYPES, type Option,
} from "@/lib/quiz";

const pick = (opts: Option[], v: unknown) => opts.find((o) => o.value === v)?.value;
const text = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return NextResponse.json({ ok: false }, { status: 400 });

  // Honeypot: people never see this field. Answer normally, send nothing.
  if (text(b.website)) return NextResponse.json({ ok: true });

  const type = pick(TYPES, b.type);
  const revenue = pick(REVENUE, b.revenue);
  const radius = pick(RADIUS, b.radius);
  const pack = pick(PACK_OPTIONS, b.pack);
  const zip = text(b.zip, 5);
  const name = text(b.name, 120);
  const email = text(b.email);
  const phone = text(b.phone, 30);

  if (!type || !revenue || !radius || !pack || !isZip(zip) || !name || !isEmail(email) || !isUsPhone(phone))
    return NextResponse.json({ ok: false }, { status: 400 });
  if (declineReason({ type, revenue })) return NextResponse.json({ ok: false }, { status: 422 });

  const lead: Record<string, string> = {
    full_name: name, email, phone, niche: "flooring",
    business_type: type, monthly_revenue: revenue,
    service_zip: zip, service_radius: radius, lead_pack: pack,
    sms_consent: b.smsConsent === true ? "Yes" : "No",
  };
  for (const k of ATTRIBUTION_KEYS) {
    const v = text(b[k], 500);
    if (v) lead[k] = v;
  }

  // Runs after the reply, so the visitor never waits on the CRM.
  after(() => sendToCrm(lead));
  return NextResponse.json({ ok: true });
}

async function sendToCrm(lead: Record<string, string>) {
  const url = process.env.CRM_WEBHOOK_URL;
  const secret = process.env.CRM_WEBHOOK_SECRET;
  if (!url || !secret) return console.warn("quiz: CRM not configured, lead not sent");
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json", "x-webhook-secret": secret },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(10_000),
      });
      if (res.ok) return;
      console.error(`quiz: CRM returned ${res.status} (attempt ${attempt})`);
    } catch (e) {
      console.error(`quiz: CRM unreachable (attempt ${attempt})`, e);
    }
  }
}
