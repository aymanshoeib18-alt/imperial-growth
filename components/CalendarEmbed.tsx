"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { useClientValue } from "@/lib/useClientValue";
import { PII_PARAM_NAMES, stripPiiFromUrl } from "@/lib/pii";
import { appendParams, getAttribution } from "@/lib/attribution";
import { GHL_CALENDAR_URL, isPlaceholder } from "@/lib/config";

// The embed URL is rebuilt only when the address bar carries contact details,
// so stripping them afterwards doesn't reload the iframe without them.
let cachedSrc: string | null | undefined;

function getSrc(): string | null {
  const q = new URLSearchParams(window.location.search);
  const hasContact = PII_PARAM_NAMES.some((k) => q.has(k));
  if (cachedSrc === undefined || hasContact) {
    const next = buildSrc();
    if (next !== cachedSrc) cachedSrc = next;
  }
  return cachedSrc;
}

function buildSrc(): string | null {
  if (isPlaceholder(GHL_CALENDAR_URL)) return null;
  const q = new URLSearchParams(window.location.search);
  // Accept "amp;email" too, in case the redirect's "&" arrived HTML-escaped.
  const get = (...keys: string[]) =>
    keys
      .flatMap((k) => [k, `amp;${k}`])
      .map((k) => q.get(k)?.trim())
      .find(Boolean) || undefined;

  const name = get("name", "full_name");
  let first = get("first_name");
  let last = get("last_name");
  if (name && !first) {
    const [f, ...rest] = name.split(/\s+/);
    first = f;
    last = last || rest.join(" ") || undefined;
  }

  return appendParams(GHL_CALENDAR_URL, {
    name: name || [first, last].filter(Boolean).join(" ") || undefined,
    first_name: first,
    last_name: last,
    email: get("email"),
    phone: get("phone"),
    ...getAttribution(),
  });
}

const isGhl = (url: string) => /leadconnectorhq\.com|msgsndr\.com|gohighlevel\.com/.test(url);

/**
 * Booking calendar (the Imperial CRM booking page, or a GoHighLevel widget).
 * Passes name / email / phone from this page's URL (sent by the Tally
 * redirect) so the booking attaches to the same contact.
 */
export default function CalendarEmbed() {
  const src = useClientValue<string | null>(getSrc, null);
  const [height, setHeight] = useState<number | null>(null);

  // The CRM booking page reports its height and tells us when a call is booked.
  useEffect(() => {
    if (isPlaceholder(GHL_CALENDAR_URL) || isGhl(GHL_CALENDAR_URL)) return;
    const origin = new URL(GHL_CALENDAR_URL).origin;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== origin || !e.data || typeof e.data !== "object") return;
      if (e.data.type === "crm-booking:height" && typeof e.data.height === "number") {
        setHeight(Math.max(320, Math.min(4000, e.data.height)));
      }
      if (e.data.type === "crm-booking:booked" && typeof e.data.redirectUrl === "string") {
        const target = new URL(e.data.redirectUrl, window.location.href);
        if (target.origin === window.location.origin) window.location.assign(target.href);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // Once the calendar has the contact details, take them out of the address
  // bar (fbclid/utm stay). Runs even if the calendar URL isn't set yet.
  useEffect(() => {
    getSrc();
    stripPiiFromUrl();
  }, []);

  if (isPlaceholder(GHL_CALENDAR_URL)) {
    return (
      <p className="border border-line p-6 text-mute">
        Calendar not connected yet. Set NEXT_PUBLIC_GHL_CALENDAR_URL.
      </p>
    );
  }

  return (
    <>
      {src ? (
        <iframe
          src={src}
          title="Book your call with Imperial Growth"
          scrolling="no"
          className={`${height ? "" : "min-h-[760px] "}w-full overflow-hidden border-0`}
          style={height ? { height } : undefined}
          id="ig-booking-widget"
        />
      ) : (
        <div className="min-h-[760px]" aria-hidden="true" />
      )}
      {isGhl(GHL_CALENDAR_URL) && <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="lazyOnload" />}
    </>
  );
}
