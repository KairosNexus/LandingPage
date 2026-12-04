import { CONTACT_WHATSAPP_URL } from "./contact-links";
import { getPartnerForPath, partners, type Partner } from "./partners";

const cookieName = "kairos_partner_referral_v2";
const windowMs = 90 * 24 * 60 * 60 * 1000;
const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:7700/api/v1";

type Referral = { token: string; expiresAt: string; firstSource: string; latestSource: string };
let memory: Referral | undefined;
let lastEvent: { key: string; id: string; promise?: Promise<void> } | undefined;

function readReferral(): Referral | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const value = document.cookie.split("; ").find((entry) => entry.startsWith(`${cookieName}=`));
    const saved = value ? JSON.parse(decodeURIComponent(value.slice(cookieName.length + 1))) as Referral : memory;
    if (saved && /^[a-f0-9]{64}$/.test(saved.token) && new Date(saved.expiresAt).getTime() > Date.now()) return saved;
  } catch { /* Storage-blocked browsers can still attribute within this page. */ }
  return memory && new Date(memory.expiresAt).getTime() > Date.now() ? memory : undefined;
}

function saveReferral(value: Referral) {
  memory = value;
  try {
    const host = window.location.hostname;
    const domain = host === "kairosng.com" || host.endsWith(".kairosng.com") ? "; Domain=kairosng.com" : "";
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${cookieName}=${encodeURIComponent(JSON.stringify(value))}; Path=/; Expires=${new Date(value.expiresAt).toUTCString()}; SameSite=Lax${domain}${secure}`;
  } catch { /* Keep the in-memory fallback. */ }
}

function sourceForPage(): Partner | undefined {
  const routePartner = getPartnerForPath(window.location.pathname);
  if (routePartner) return routePartner;
  const source = new URLSearchParams(window.location.search).get("utm_source");
  return source && Object.hasOwn(partners, source) ? partners[source] : undefined;
}

function randomToken() {
  return Array.from(crypto.getRandomValues(new Uint8Array(32)), (value) => value.toString(16).padStart(2, "0")).join("");
}

// Record once per navigation. The event ID is reused after a failed request,
// so retries/remounts cannot inflate page views. Only referred browsers are recorded.
export async function trackPartnerVisit(): Promise<void> {
  if (typeof window === "undefined") return;
  const partner = sourceForPage();
  let saved = readReferral();
  if (!saved && !partner) return;
  if (!saved) {
    lastEvent = undefined;
    saved = { token: randomToken(), expiresAt: new Date(Date.now() + windowMs).toISOString(), firstSource: partner!.slug, latestSource: partner!.slug };
    saveReferral(saved);
  }
  const key = window.location.pathname + window.location.search;
  if (lastEvent?.key === key && lastEvent.promise) return lastEvent.promise;
  const event = lastEvent?.key === key ? lastEvent : { key, id: crypto.randomUUID() };
  lastEvent = event;
  const params = new URLSearchParams(window.location.search);
  const campaign = (name: string) => (params.get(name) || "").replace(/[^a-zA-Z0-9_. -]/g, "").slice(0, 120);
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 3000);
  event.promise = (async () => {
    try {
      const response = await fetch(`${apiBase.replace(/\/$/, "")}/partner-referrals/visits`, {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: controller.signal,
        body: JSON.stringify({ eventId: event.id, referralToken: saved.token, referralPartner: partner?.slug, path: window.location.pathname, campaign: campaign("utm_campaign"), medium: campaign("utm_medium"), content: campaign("utm_content") }),
      });
      if (!response.ok) throw new Error("Referral visit unavailable");
      const { data } = await response.json() as { data: Referral | null };
      if (data) saveReferral(data);
    } catch {
      // Lead submissions still carry a known source if visit recording is down.
      event.promise = undefined;
    } finally { window.clearTimeout(timeout); }
  })();
  return event.promise;
}

export function rememberPartnerReferral(_partner: Partner) {
  void trackPartnerVisit();
}

export function getPartnerReferral(): Partner | undefined {
  if (typeof window === "undefined") return undefined;
  const source = sourceForPage()?.slug || readReferral()?.latestSource;
  return source && Object.hasOwn(partners, source) ? partners[source] : undefined;
}

export async function getReferralSubmission(): Promise<{ referralToken?: string; referralPartner?: string }> {
  if (typeof window === "undefined") return {};
  await trackPartnerVisit();
  const saved = readReferral();
  const source = sourceForPage()?.slug || saved?.latestSource;
  return { referralToken: saved?.token, referralPartner: source && Object.hasOwn(partners, source) ? source : undefined };
}

// These links carry a readable source into the actual message. A click is not
// recorded as a received enquiry; admins can record the conversation afterwards.
export function decoratePartnerContactLink(anchor: HTMLAnchorElement) {
  const partner = getPartnerReferral();
  if (!partner) return;
  const url = new URL(anchor.href, window.location.href);
  const reference = `Referred through ${partner.name} (${partner.slug}).`;
  if (url.origin + url.pathname === CONTACT_WHATSAPP_URL) {
    const text = url.searchParams.get("text") || "Hello Kairos, I’d like to discuss my hiring needs.";
    if (!text.includes(reference)) url.searchParams.set("text", `${text}\n\n${reference}`);
    anchor.href = url.toString();
  } else if (url.protocol === "mailto:" && url.pathname.toLowerCase() === "info@kairosnexusglobal.com") {
    const body = url.searchParams.get("body") || "Hello Kairos, I’d like to discuss my hiring needs.";
    if (!body.includes(reference)) url.searchParams.set("body", `${body}\n\n${reference}`);
    anchor.href = url.toString();
  }
}
