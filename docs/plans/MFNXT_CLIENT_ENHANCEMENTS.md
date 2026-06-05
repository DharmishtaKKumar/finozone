# MFnxt client enhancements — MOM items (25 May 2026)

**Date:** 2026-05-25
**Status:** Triaged — items categorised as client-specific vs shared enhancements
**Source:** Client MOM shared via WhatsApp / Slack, captured 2026-05-25
**Plan:** Enhancements (good-to-haves) will be built + tested in finvesto first, then ported to mfnxt. Client-specific items are handled directly in mfnxt.

---

## Items from MOM

### Client-specific (mfnxt only)

| # | Item | Category | Notes |
|---|---|---|---|
| C1 | Non-KYC flow: error after uploading documents | Bug | Needs reproduction + logs. Which document upload step? |
| C2 | Admin page: give access ASAP | Admin | mfnxt-admin access provisioning — not an app change |
| C3 | Order status still "Processing" (FP updating CAMS/KFintech reports) | Data sync | FP-side report generation delay? Or our order-status mapping not handling the updated state? |
| C4 | Changing funds in baskets — some AMCs not empanelled with Cybrilla | Config/data | Updated fund list shared via WhatsApp. Needs basket fund swap in DB + verify AMC empanelment. |
| C5 | All empanelled AMC funds not reflecting in app | Data sync | MF data service may be missing schemes. Check `mf_data` DB sync job + verify scheme_code coverage against FP's empanelled list. |
| C6 | Returns, expense ratio, fund details inaccurate | Data quality | Source: PulseLab / mf_data service. Verify freshness of NAV + metadata sync. |
| C7 | Investment comparison incorrect (savings ~3-4%, FD ~5-6%) | Hardcoded data | Find where comparison rates are sourced. Update to realistic defaults. |
| C8 | Email images not visible | Email template | Check email HTML — images likely use relative paths or blocked CDN. Test in Gmail/Outlook. |
| C9 | Email footer "Copyright@2025" → "Copyright@2026" | Email template | Quick find-and-replace in email templates. |

### Shared enhancements (build in finvesto first, port to mfnxt)

| # | Item | Category | Finvesto status | Effort est. |
|---|---|---|---|---|
| E1 | Remove "Hybrid" and "Other" from front page; add "View More" | UI | Not started | 1–2h mobile |
| E2 | "Start Your Investment" not eye-catching; login option hard to find | UX | Not started | Design call + 2–3h mobile |
| E3 | Front page still shows "Start Investment" after user has invested | Bug/UX | **Fixed in finvesto** (`eacbb61` — kyc_status_id alignment for ACCOUNT_CREATED/INVESTED). Port to mfnxt. | 15 min port |
| E4 | Equity and Debt funds displayed separately | UI | Not started — needs category filter on fund list | 2–3h mobile |
| E5 | Reports: "View" option to view investments in-app (not just download) | Feature | Not started | 4–6h (backend report endpoint + mobile viewer) |
| E6 | Auto-fetch customer details from KYC records (avoid re-entry) | UX | Not started — partially exists (PAN lookup populates name) | 2–3h audit + implement |
| E7 | City/State auto-populate from PIN code | UX | Exists in finvesto (pincode lookup), may have edge cases | 30 min audit + port |
| E8 | Nominee address "Same as Above" option | UX | Nominee toggle shipped in finvesto (`4bb1603`), but address-copy is new | 1–2h mobile |
| E9 | No back button after net banking details (webview stuck) | Bug/UX | **Fixed in finvesto** (`ce4acef` — mandate webview PENDING handler). Port to mfnxt. | 15 min port |

---

## Priority grouping

### Quick wins (can port from finvesto immediately)
- **E3** — front page "Start Investment" after investing (already fixed)
- **E9** — webview back button on mandate/payment (already fixed)
- **E7** — pincode → city/state (exists, needs audit)

### Medium effort (build in finvesto, then port)
- **E1** — remove Hybrid/Other, add View More
- **E4** — separate Equity vs Debt display
- **E8** — nominee "Same as Above" address

### Larger features
- **E2** — "Start Your Investment" UX redesign (needs design call)
- **E5** — in-app report viewer
- **E6** — auto-fetch from KYC records

### Client-specific (handle in mfnxt directly)
- **C1–C9** — see table above. C9 (copyright year) is 5 min. C8 (email images) needs debugging. The rest need investigation or data fixes.

---

## How to port finvesto fixes to mfnxt

The two projects share the same FastAPI backend structure (forked from the same base). For mobile, both are React Native 0.71 with the same component library. Porting approach:

1. Cherry-pick the backend commit from finvesto's `cybrilla-poa` branch.
2. Resolve any model/table name differences (finvesto uses `customer` schema; mfnxt may differ).
3. For mobile: diff the specific file in finvesto-user-mobile vs mfnxt-user, apply the same change. Don't blindly copy — screen names, navigation routes, and theme constants may differ.
4. Test on mfnxt's dev environment before declaring done.

Commits ready to port:
- `eacbb61` (E3: kyc_status_id fix)
- `ce4acef` (E9: webview mandate PENDING handler)

---

## From 2026-06-02 client emails (Sadvika K) — client-specific (mfnxt only)

These are mfnxt branding/content, NOT shared product enhancements — keep them here, don't
push to the parent (per Jewel: only good-for-the-product, configurable items go up). The
shared/product-wide items from the same emails are in
`finvesto-api/docs/plans/SHARED_ENHANCEMENTS.md` (E10–E15).

| # | Item | Category | Notes |
|---|---|---|---|
| C10 | Home banner "Start Your Wealth Creation Journey": new colour scheme + recolour "Create Your Account" button for visibility | UI/branding | mfnxt theme only |
| C11 | About page: replace with supplied copy (index-fund positioning, key features, market-risk disclaimer) + **remove mobile number** | Content | mfnxt content. Note: `050e2b3` already touched "about us" — verify against the new copy |

**A3 — FUNCTIONALITY BUG (classified by Jewel 2026-06-03; reported by Sadvika, UI email).**
"Action button hidden / not clickable, esp. during payment & before selecting UPI." Can
block payment completion → treat as a bug, not an enhancement. **Lead (invest.js):** the
Invest/Create-mandate `PrimaryButton` is OUTSIDE the ScrollView (line ~1059, after the
ScrollView closes ~1055) inside a 95%-max-height bottom-sheet (`maxHeightkFull95`, ~811),
wrapped in `KeyboardAvoidingView behavior='padding'` (~817, 'padding' even on Android).
When content is tall (UPI-app list shown) or the keyboard is open, the button is pushed
off-screen/clipped. **Fix:** `behavior={Platform.OS==='ios'?'padding':'height'}` (or Android
adjustResize) + make the CTA a sticky/always-visible footer or add ScrollView paddingBottom.
Owner: mobile (Anson). Reproduce: small-screen Android, keyboard open on payment step.

**Already addressed / in-flight (cross-checked vs commits):**
- Nominee pincode (E7) + same-as-address (E8) + home redirect (E3) — done in finvesto, port.
- Form keyboard-next: `fdd5e5a` (address) done in mfnxt; extend to login/other forms (E14).
