# Partner landing pages

NextGen Venture Partners: `/nextgenvp`. Loyola University Maryland: `/loyola`.

The page uses Kairos’s shared design tokens, header, footer, hiring form, and existing client reviews. Pricing links to `/pricing` in all header navigation and the footer. Discounted rates remain on the NextGen page; the public pricing page has no NextGen promotion or partner FAQ. The audience selection modal is omitted because this page is for companies.

## Another partnership

1. Add the partner’s slug, name, short name, discount percentage, and hero image (public asset path and alt text) to `src/lib/partners.ts`.
2. Create `src/app/<slug>/page.tsx`, following `src/app/nextgenvp/page.tsx`, with partner-specific metadata and `<PartnerLanding partner={partners.<slug>} />`.
3. Shared page structure, navigation, and referral handling apply automatically.

## Pricing

Approved monthly USD talent rates live in `src/lib/pricing.ts`, shared by `/pricing` and the NextGen rate section. Seven roles have 40, 80, and 160 hour options. NextGen prices are calculated from standard rates using the configured partner discount; original rates are crossed out. On mobile, capacity buttons switch the visible price column. These are talent payment rates, not subscription plans; eligibility and final scope/terms are confirmed in the quote.

## Lead attribution

Partner routes and approved `utm_source` values record anonymous visits in Kairos’s backend (`POST /partner-referrals/visits`). No Google Analytics event or external analytics service is used by this feature. Existing site analytics are unchanged.

A random referral token is stored in a first-party cookie for 90 days. The backend stores its SHA-256 hash. The first source and campaign stay unchanged; later explicit partner visits update the latest source/campaign and restart the 90-day window. Direct return visits do not extend it. Page-event IDs deduplicate retries and React remounts. Only referred browsers are recorded; page paths exclude queries. No names, emails, IP addresses, or user-agent strings are recorded with anonymous visits.

SOW submissions, company enquiries, and call bookings send structured attribution to the backend. The backend resolves and saves the original/latest source, visitor ID, and prospect ID. SOW text remains unchanged. Internal notification emails display the resolved source. The business contact form uses this API; talent contact messages and talent verification submissions are outside this integration.

Identified prospects keep their original source after cookie expiry. The shared cookie on `kairosng.com` is readable on `app.kairosng.com`; verified company accounts link to the same prospect by normalized email. Separate external preview domains cannot share this cookie. Storage-blocked browsers have an in-memory fallback; blocked cookies and separate devices limit anonymous continuity. Tracking failure does not block a lead submission: a configured landing source can still be saved, without a counted visit. Referral tokens never authenticate a user or authorize discounts.

Email and private WhatsApp contact links prefill a readable partner reference. Received conversations can be recorded manually in the admin app. Clicking a link does not count as an enquiry.

## Admin workflow

Open **Growth → Partner referrals** (`/admin/partner-referrals`) in the app. Admin and superadmin roles can filter by original partner, status, name, email, or company; inspect SOWs/enquiries/calls; update follow-up notes and status; and record direct outreach. Talent and company accounts cannot read these endpoints.

Reports show browser/page-view counts, prospects, SOW submissions, enquiries, call bookings, linked company accounts, qualified prospects, and hires. Traffic uses visit source; prospect and conversion totals use original source. SOW/enquiry/call totals count successful team notifications; stored submissions whose email handoff failed remain visible in prospect details. Hires are a team-maintained status, not automatic payment reporting. Totals cover recorded history, with no historical message-tag backfill.

## Deployment order

This feature spans three repositories. Deploy together in this order:

1. In `backend`, generate Prisma client and deploy migration `20261202150000_partner_referrals` using the existing migration workflow.
2. Deploy backend API with partner-referral endpoints.
3. Deploy `frontend` app with admin report and company-account linking.
4. Deploy `landingPage` with structured submission fields and persistent visit capture.

Existing `NEXT_PUBLIC_API_URL` and `VITE_BASE_API_URL` must point to that backend. Deploying the new landing code before the backend would cause submissions to reject the new fields. Production database migration is not executed as part of local source changes.

Adding another partnership also requires its slug in backend `PARTNER_SLUGS` and admin partner options.

## Verification

- Landing referral checks: `node --test scripts/partner-referral.test.cjs`.
- Backend unit checks: `npm test -- --runInBand partner-referrals business-inquiries`.
- Database/HTTP integration checks: set `REFERRAL_TEST_DATABASE_URL` to an isolated local database whose name starts with `kairos_referral_test`, then run `npm test -- --runInBand partner-referrals.integration`. Email delivery is mocked. Tests reject non-local database URLs and skip when the variable is absent.
- App cookie handoff checks: `npm test -- src/services/partnerReferralService.test.ts`.

For local preview, run `npm run dev` in `landingPage` and open `/nextgenvp`.

## Loyola University Maryland

Loyola uses the shared partner page with the same 20% discount and a separate `loyola` referral source. The official university logo is displayed unaltered in green on white, with clear space, alongside a separate Kairos mark. Its source is the university’s current digital brand download:

- Brand guide: https://www.loyola.edu/about/brand/logo-visual-identity/
- Logo: https://www.loyola.edu/_media/about/brand/logo-visual-identity/downloads/loyola-primary-centered-rgb-green.png
- Center background: https://www.loyola.edu/department/center-innovation-entrepreneurship/about/
- Wendy Bolger’s role verified: https://www.loyola.edu/department/center-innovation-entrepreneurship/about/our-team/

Admin filters/manual outreach and backend source validation include Loyola. Team SOW/enquiry/call notifications use `[Loyola | 20% partner benefit]` and the full university name. No additional migration is required beyond the existing referral migration. As with NextGen, backend support must be deployed before structured referral submissions from this page.
