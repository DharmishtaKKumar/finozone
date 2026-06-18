# Agent prompt — safely port finvesto mobile changes into mfnxt-user

**Date:** 2026-06-12
**Use:** Paste the section below ("=== PROMPT ===") to a Claude Code agent that has filesystem
access to the four repos named under "Repos & branches". It ports 8 finvesto **mobile** changes
plus **1 backend** change into mfnxt **safely** — verifying, not blind-copying.

**Covers backend too:** mobile items 1–8 go into `mfnxt-user`; backend item **B1**
(`is_mandate_sip`) goes into `finvesto-nse-base`. Mobile item 7 is **blocked on B1** — do B1 first.

---

=== PROMPT ===

You are porting a specific set of mobile changes from the **finvesto** RN app into the
**mfnxt** RN app. mfnxt is a fork of the same base, so structure is similar but **NOT
identical** — theme constants, screen wording, branding, and some flows differ. Your job is to
reproduce each change's *intent* in mfnxt, not to paste finvesto code verbatim.

## Repos & branches
- **SOURCE (read-only, source of truth):** `/Users/jewel/Projects/investo`, branch `jewel-dev`.
- **TARGET (you edit here):** `/Users/jewel/Projects/mfnxt-user`, branch `rn-version-update`.
- **BACKEND SOURCE (read-only):** `/Users/jewel/Projects/finvesto-api`, branch `cybrilla-poa`.
- **BACKEND TARGET (you edit for B1):** `/Users/jewel/Projects/finvesto-nse-base`, branch
  `cybrilla-poa` (this is mfnxt's live backend; `mfnxt-prod` branch is stale).

## Hard rules (safety)
1. **Per item:** (a) `git show <commit>` in investo to see the finvesto change; (b) Read the
   FULL target file in mfnxt; (c) apply the *equivalent* edit; (d) lint the file; (e) confirm you
   introduced **no new** lint errors (repo has many pre-existing `exhaustive-deps` / `Icon
   not defined` — those are NOT yours).
2. **Do NOT blind-copy.** Verify every imported symbol exists in mfnxt (theme `COLORS`/`Styles`,
   component names, prop names). mfnxt's theme is structured differently — if a constant is
   missing, find mfnxt's equivalent; do not invent one.
3. **Preserve mfnxt-only work.** Do not revert or overwrite: PAN-DOB strict gate, dropdown
   accessibility cues, fund-detail sparse-data guards, mfnxt branding/wording. If a port would
   conflict with mfnxt-intentional wording, keep mfnxt's wording and change only what the item
   strictly requires.
4. **Backend-dependent items (7 & 8):** verify the backend prerequisite in `nse-base` FIRST. If
   absent, **STOP that item**, leave a note, and continue with the others — do not ship mobile
   code that calls a non-existent flag/endpoint.
5. **Commits:** one commit per item on `rn-version-update`, using the finvesto-style message.
   **Do NOT push** without explicit confirmation from the user.
6. **Already in mfnxt — DO NOT touch:** the payment-loader "preparing" state (built in mfnxt
   first), basket redeem-overview routing, webview MANDATE callback, Life Goals back button.
7. **Do NOT port E4** (equity/debt fund split) — it was reverted in finvesto (commit `814c771`).

## Items (priority order)

### 1. E10 — name label "as per PAN"  ·  source commit `362ff0e`
- Finvesto: `App/Src/Container/Auth/signup.js` — name `CustomTextInput` label → `Enter your name as per PAN` (sentence case, PAN uppercase).
- mfnxt target: same signup/welcome name field. Match mfnxt's label casing convention.

### 2. E11 — address "Special characters are not allowed"  ·  `362ff0e`
- Finvesto: `App/Src/Container/KYC/address-detail.js` — split each address-line check into:
  empty → "Address cannot be empty"; else fails allowed-char regex → "Special characters are not
  allowed". **Allowed-char regex is unchanged.**
- mfnxt target: the same address validation block. Keep mfnxt's existing regex; only split the
  message. NOTE: backend does not enforce this — it's a frontend-only message fix.

### 3. E12 — bank account type "Savings" first  ·  `362ff0e`
- Finvesto: `App/Src/Container/KYC/bank-detail.js` — sorts `GENERAL_DATA.bank_account_types` so a
  `/saving/i` label comes first; rest keep order.
- mfnxt target: where `accountTypes` is initialised from `GENERAL_DATA.bank_account_types`.

### 4. E13 — nominee identity doc-no: UPPERCASE + placeholder + (investigate) duplicate `*`  ·  `362ff0e`
- Finvesto: `App/Src/Components/Card/nominee-detail.js` — adult + guardian doc-no fields:
  `autoCapitalize='characters'`, `onChangeText` wraps `.toUpperCase()`, placeholder
  `'John Honai'` → `'Enter document number'`.
- mfnxt target: `nominee-detail.js` ~L767–775 (adult) + ~L739/675 area (guardian) — same edits.
- **Duplicate `*` (client-reported, mfnxt-specific):** finvesto renders a single asterisk via
  `isMandatory`. In mfnxt, **investigate** where a second asterisk appears: check (a) the label
  string for a literal `*`, (b) `CustomTextInput`/`DropdownList` rendering of `isMandatory`,
  (c) the "Select Identity document" dropdown above it. Remove the duplicate so exactly one `*`
  shows. Do not assert the location — find it.

### 5. E7 — nominee pincode → city/state auto-populate  ·  `969cca7` (final state incl. `39bee53`, `7aee145`)
- Finvesto: `App/Src/Components/Card/nominee-detail.js` — `_lookupPincode(value, type)` calls
  `general/pincode-lookup` and sets state/city for adult + guardian; two `useEffect`s fire it on
  a valid 6-digit India pincode. This is exactly what the client reported missing on the nominee
  tab. Port the lookup fn + both effects. Verify mfnxt's nominee form uses the same state setters
  (`setStateId/Name`, `setCityId/Name`, guardian equivalents) — wire to whatever mfnxt calls them.
- **Do NOT port the E4 equity/debt parts of `969cca7`.**

### 6. E8 — nominee "Same as customer address" toggle  ·  `969cca7`
- Finvesto: `nominee-detail.js` — `sameAsCustomer` state (~L105–106) + toggle UI (~L810–841)
  that copies the user's permanent address into the nominee address. Uses `COLORS.PRIMARY_COLOR`
  / `COLORS.CARBON_GREY`.
- mfnxt target: **verify these COLORS exist in mfnxt's theme** (path differs); substitute mfnxt's
  equivalents if not. Verify the source of the customer's permanent address in mfnxt's Redux.

### 7. is_mandate_sip — show success without polling  ·  `e5571d4`  ⚠️ BACKEND-DEPENDENT
- Finvesto: `App/Src/Container/Goal/invest.js` — when the invest response has `is_mandate_sip`,
  skip payment-URL polling and show success (mandate auto-debits the first installment).
- **PRECONDITION — KNOWN BLOCKED:** `is_mandate_sip` is **absent from nse-base** (verified across
  all its branches). You MUST complete **Backend item B1 first**; only then port this mobile
  change. Without B1 the app would read a flag the backend never sends.

### 8. invest `'goal'` async-poll branch  ·  `da91d37`  ⚠️ BACKEND-DEPENDENT
- Finvesto: `invest.js` — adds `'goal'` to the `investFrom` conditions that poll
  `_pollBasketPaymentUri` for the async ONDC payment URL (UPI + netbanking).
- mfnxt `invest.js` already has `_pollBasketPaymentUri` (~L497) and basket/mf branches (~L719/740)
  but no `'goal'`. Add `'goal'` to those conditions.
- **PRECONDITION — SATISFIED:** nse-base already exposes the basket/goal payment-uri poll
  endpoints (verified in `basket.py` / `mf.py` / `payment.py`). No backend work — just add
  `'goal'` to the mobile conditions.

## BACKEND PORT — do this BEFORE mobile item 7

**Context — this is NOT a one-way copy.** finvesto-api and nse-base are forks that diverged from a
common base (2026-04-30): finvesto-api is 127 commits ahead, **nse-base is 159 ahead**. nse-base
has substantial work finvesto LACKS (comms/email/push wiring, portfolio shared-folio goal split).
So: **never overwrite or revert a nse-base file wholesale, and never copy a finvesto controller
function verbatim** — nse-base's SIP/mandate code is structured differently. Add ONLY the one
missing feature below, by editing nse-base's own code in place.

### B1. `is_mandate_sip` — skip payment-URL gen for mandate-based SIPs
- **Verified gap:** present in finvesto-api (`goal.py`, `basket.py`, `mf.py`), **absent from every
  nse-base branch** (`cybrilla-poa`, `master`, `mfnxt-prod`).
- **Source (read-only, finvesto-api @ cybrilla-poa):**
  - `project/controller/v2/customer/mf.py`     — commit `dbb89ee` (also "adds the flag everywhere")
  - `project/controller/v1/customer/goal.py`   — commit `2baa6a7` (+ part of `dbb89ee`)
  - `project/controller/v2/customer/basket.py` — commit `ddc1445` (+ part of `dbb89ee`)
  - Read all three with `git show dbb89ee 2baa6a7 ddc1445` to see the exact logic.
- **What it does:** for a SIP backed by an existing mandate, the first installment auto-debits via
  the mandate, so there is no payment to make. The backend must (a) **skip payment-URL
  generation** for that case and (b) return **`is_mandate_sip: true`** in the response, so the app
  shows success immediately instead of polling a URL that never comes.
- **Target (finvesto-nse-base @ cybrilla-poa):** the same three controllers. In each, find where
  the SIP path generates the payment URL, add the mandate short-circuit, and include the
  `is_mandate_sip` flag in the response payload. **Match nse-base's existing variable/response
  conventions** — do not import finvesto's.
- **Safety:** read nse-base's version of each controller in full first; confirm how it detects a
  mandate-based SIP in *its* schema before wiring the short-circuit. One commit on `cybrilla-poa`,
  message style like finvesto's. **Do not push** without confirmation.
- **Test:** trigger a mandate-based SIP for mf, goal, and basket → response carries
  `is_mandate_sip: true` and **no** payment URL; a non-mandate SIP is unchanged.

### Backend — already present in nse-base, DO NOT port
Verified already in nse-base (independently developed or previously ported): goal/basket
**payment-uri poll endpoints**, **SIP FOT batch flow**, **FP field-level error surfacing**,
**nominee adult identity-proof v2**, **holdings/transaction/capital-gain report**.

### Backend — reverse direction (FYI, OUT OF SCOPE here)
nse-base has **portfolio shared-folio goal split** (and more comprehensive comms/push wiring) that
finvesto-api lacks. That would flow nse-base → finvesto and is a *separate* effort — do NOT touch
it in this task.

## When done
- Run the project linter on every file you touched; report only NEW issues.
- Produce: a per-item table (commit, files, PORTED / SKIPPED+reason), and a QA checklist a tester
  can run on a mfnxt build.
- List any items skipped on backend-precondition grounds, with the exact missing flag/endpoint.
- Do NOT push; wait for the user to review.

## References
- Finvesto handover (diffs + QA matrix): `investo/docs/HANDOVER_CLIENT_ENHANCEMENTS_2026-06-03.md`
- Master plan: `finvesto-api/docs/plans/SHARED_ENHANCEMENTS.md`
- mfnxt client items: `mfnxt-user/docs/plans/MFNXT_CLIENT_ENHANCEMENTS.md`
- Mobile source commits (in `investo`): `362ff0e` (E10–E13), `969cca7` +`39bee53`+`7aee145`
  (E7/E8), `e5571d4` (mobile is_mandate_sip), `da91d37` (goal poll). Do NOT port `814c771`/E4.
- Backend source commits (in `finvesto-api`): `dbb89ee` (mf + flag), `2baa6a7` (goal),
  `ddc1445` (basket). Backend diff basis: merge-base `d5b7598` (2026-04-30); finvesto-api +127,
  nse-base +159 commits ahead.
- Suggested order: **B1 backend** → mobile **7** (paired) → mobile **1–6, 8** (independent).

=== END PROMPT ===
