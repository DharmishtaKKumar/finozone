# Agent prompt — port finvesto → mfnxt (Batch 2: remaining gaps + backend)

**Date:** 2026-06-18
**Status:** **Batch 1 (8 mobile UX items) is ALREADY PORTED and verified in `mfnxt-user`** — do NOT
re-port them. This doc now covers the **remaining gaps** found in a full ~4-week sweep, plus an
**urgent backend pairing**.
**Use:** Paste the `=== PROMPT ===` block to a Claude Code agent with access to all four repos.

---

## Already done — DO NOT re-port (verified present in `mfnxt-user @ rn-version-update`)
E10, E11, E12, E13, E7, E8 (incl. SIGNUP_PROGRESS wiring + dedupe asterisk), **mobile
`is_mandate_sip`** (`515a84e`), **goal-poll** (`6c2434f`), payment-loader "preparing", basket
redeem-overview, webview MANDATE callback (E9), Life Goals back button, orders `fund_tab` routing,
radio-group undefined guard, settings nominee-after-account, cancel-SIP flow, report "View" button.

---

=== PROMPT ===

You are porting the **remaining** finvesto changes into mfnxt. Batch 1 (8 client-UX items) is
already done — do not touch it. mfnxt is a fork: similar structure, but theme/branding/wording and
some flows differ. Reproduce each change's *intent*; never paste finvesto code verbatim.

## Repos & branches
- **MOBILE SOURCE (read-only):** `/Users/jewel/Projects/investo`, branch `RN-version-update`
  (origin = GitHub `evoqins-docs/finvesto-S-Investment` — the migrated repo).
- **MOBILE TARGET:** `/Users/jewel/Projects/mfnxt-user`, branch `rn-version-update`
  (origin = Bitbucket `finozone-mobile/user` — NOT migrated; still Bitbucket).
- **BACKEND SOURCE (read-only):** `/Users/jewel/Projects/finvesto-api`, branch `cybrilla-poa`.
- **BACKEND TARGET:** `/Users/jewel/Projects/finvesto-nse-base`, branch `cybrilla-poa`
  (mfnxt's live backend; the forks have diverged BOTH ways — nse-base is ~159 commits ahead with
  its own comms/push/portfolio work. Never overwrite/revert a nse-base file wholesale).

## Hard rules (safety)
1. Per item: `git show <commit>` in the source → Read the FULL target file → apply the equivalent
   edit → lint → confirm NO new lint errors (repo has many pre-existing `exhaustive-deps` /
   `Icon not defined` — not yours).
2. **No blind-copy.** Verify every imported symbol exists in the target (theme `COLORS`/`Styles`,
   components, prop names, response fields). Substitute the target's equivalents; never invent.
3. **Preserve target-only work** (PAN-DOB strict gate, dropdown a11y, fund-detail guards, mfnxt
   branding/wording, nse-base comms/push/portfolio). If a port conflicts with intentional mfnxt
   wording, keep mfnxt's and change only what the item strictly requires.
4. One commit per item, finvesto-style message. **Do NOT push** without explicit confirmation.
5. Honour the **DO NOT PORT** and **VERIFY** lists below.

## ✅ B1 is DONE — do not re-port
**B1 — `is_mandate_sip` backend is already committed and LIVE in prod** (nse-base `7e4a702` on
`cybrilla-poa`, deployed to `finvesto-nse-ba-ondc-prod` on 2026-06-18, LastUpdateStatus Successful).
The flag is present in all three controllers (mf.py / basket.py / goal.py), matches nse-base's own
conventions (`mandate_based_sip_mf`), and is verified frontend-safe (non-mandate path unchanged;
fields are additive). Paired with the mobile reader (`515a84e`), mandate SIPs are wired end-to-end.
**Skip B1.** Remaining backend work is B2–B4 below (all VERIFY-first).

## BACKEND items (target: finvesto-nse-base @ cybrilla-poa)

### B1 — `is_mandate_sip`  ✅ DONE — nse-base `7e4a702`, deployed prod 2026-06-18
- Source (finvesto-api): `dbb89ee` (mf), `2baa6a7` (goal), `ddc1445` (basket). Already ported into
  nse-base `mf.py` / `basket.py` / `goal.py` (flag present in all three), matching nse-base's own
  conventions, verified frontend-safe, and live in prod. **No action — listed for traceability.**

### B2 — UPI hosted-https page on non-prod (VERIFY first)
- Source: `ef2fbdc` "force UPI hosted https page on non-prod for invest/basket/goal".
- Only relevant if mfnxt's non-prod env needs the same payment-simulation behaviour. Verify nse-base
  doesn't already handle this under different naming; port only if genuinely missing.

### B3 — disable old created mandate (VERIFY first)
- Source: `af33014` "disable_old_created_mandate". Confirm nse-base lacks equivalent mandate-cleanup
  before porting.

### B4 — scheme-not-present fallback (VERIFY first — may be schema-specific)
- Source: `77c8f9e` "scheme-not-present fallback + surface field-level errors". NOTE: finvesto's
  scheme/AMC joins are finvesto-schema-specific (e.g. `amc_code` vs `mf_data_amc_id`). Verify
  nse-base's schema before porting; adapt, don't copy.

### Backend — already in nse-base, DO NOT port
AMC `amc_code` join, cancel/edit SIP, `review_completed` poll, basket null-`returns_data` guard,
nominee identity-proof v2, SIP FOT batch flow, goal/basket payment-uri endpoints, capital-gain
report.

## MOBILE items (target: mfnxt-user @ rn-version-update)

### M9 — app version on Profile (READY, trivial)
- Source: `6fa59fc` "feat(profile): add footer with member-since date + app version" —
  `App/Src/Container/Profile/profile.js` (~L158): footer showing member-since + `Finvesto
  v{DeviceInfo.getVersion()} ({DeviceInfo.getBuildNumber()})`.
- Target: mfnxt `Profile/profile.js`. `react-native-device-info` is already imported in mfnxt
  (`Other/reports.js`). **Use mfnxt's app name**, not "Finvesto".

### M10 — Bank Accounts / multibank screen (GATED — needs a decision + backend)
- Source: `c51af72` (Bank Accounts screen: list + set-primary), `af10ac6` (drawer entry +
  verification badge), `926793f` (add-bank via `/bank/add-bank`, webview PENDING). Files:
  `Other/bank-accounts.js`, `Other/index.js`, `Other/settings.js` ("Manage all ›" link),
  `Profile/update-bank.js`.
- **GATE 1 (product):** does mfnxt offer multiple bank accounts? If it's single-bank by design, do
  NOT port — ask the user.
- **GATE 2 (backend):** multibank lives in 3 places (our DB + FP `bank_accounts` + FP
  `folio_defaults`). nse-base must expose add-bank / set-primary / list endpoints. Verify these
  exist before any UI port; if absent, this needs a backend port first.

## DO NOT PORT
- **UPI→netbanking bypass** (`ecd5940`): a finvesto test hack — `if (paymentId == 1 && false) //
  for FINVESTO Testing purpose`. Env-specific, never port.
- finvesto branding (app name, logo). E4 equity/debt split (reverted in finvesto, `814c771`).

## VERIFY (uncertain — may be n/a in mfnxt)
- **KYC status-6 / post-invest redirect (E3):** finvesto fixed an invested user being bounced to
  the KYC flow via `kyc_status_id` mapping (ACCOUNT_CREATED→5, INVESTED→6). mfnxt redesigned its
  KYC/home (KycCards + pan-dob gate) and shows NO matching markers → likely handled differently.
  Verify a fully-invested mfnxt user is NOT redirected to KYC; only port a guard if the bug repros.

## When done
- Lint every touched file; report only NEW issues.
- Produce a per-item table: PORTED / SKIPPED+reason / BLOCKED-on-backend.
- B1 is already shipped (see top) — no action; B2–B4 are the open backend candidates.
- Do NOT push; wait for review.

## References
- Mobile source commits (investo): `6fa59fc` (M9 app version), `c51af72`/`af10ac6`/`926793f`
  (M10 multibank). DO NOT port `ecd5940` (test hack) or `814c771` (E4).
- Backend source commits (finvesto-api): `dbb89ee`/`2baa6a7`/`ddc1445` (B1), `ef2fbdc` (B2),
  `af33014` (B3), `77c8f9e` (B4).
- Batch-1 (done) lives in mfnxt history: `526fb5d` E10 … `e4d0c5f` E8, `515a84e` is_mandate_sip,
  `6c2434f` goal-poll, `0ec5e8d` port QA matrix.
- Plans: `finvesto-api/docs/plans/SHARED_ENHANCEMENTS.md`,
  `mfnxt-user/docs/plans/MFNXT_CLIENT_ENHANCEMENTS.md`.

=== END PROMPT ===
