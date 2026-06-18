# QA matrix — finvesto→mfnxt port batch (8 mobile + B1 backend)

**Date:** 2026-06-18
**Status:** Backend B1 LIVE in prod; mobile batch on `rn-version-update`, pending TestFlight
**Scope:** Verify the 8 ported mobile items + the B1 backend flag on a TestFlight build
**Backend:** `finvesto-nse-ba-ondc-prod` (Lambda) — B1 deployed 2026-06-18, State=Active/Successful, no import errors

---

## What changed

| # | Item | Where | Commit |
|---|------|-------|--------|
| 1 | E10 — signup name label "Enter your name as per PAN" | signup.js | `526fb5d` |
| 2 | E11 — address: "Special characters are not allowed" (split from empty) | address-detail.js | `e291b64` |
| 3 | E12 — bank account types: Savings listed first | bank-detail.js | `726e83e` |
| 4 | E13 — nominee identity doc-no: UPPERCASE + placeholder + single asterisk | nominee-detail.js | `d75e047` |
| 5 | E7 — nominee pincode → state/city auto-populate | nominee-detail.js | `6b4b4df` |
| 6 | E8 — nominee "Same as customer address" toggle | nominee-detail.js, manage-nominee.js | `459bfde` |
| 6b | E8 wiring fix — toggle reads SIGNUP_PROGRESS (was wrongly USER_DATA → toggle never showed) | manage-nominee.js | `e4d0c5f` |
| 7 | is_mandate_sip — SIP success without payment polling | invest.js | `515a84e` |
| 8 | 'goal' added to payment-URI poll branches | invest.js | `6c2434f` |
| B1 | backend: return `is_mandate_sip` + skip payment-URL gen for mandate SIPs | mf.py, basket.py, goal.py (nse-base) | `7e4a702` |

---

## Test steps (run on the TestFlight build)

### 1. E10 — name label
- Open signup / name entry screen.
- ✅ Name field label reads **"Enter your name as per PAN"** (PAN uppercase).

### 2. E11 — address validation
- KYC → Address. Leave address line 1 empty → Continue.
- ✅ Error: **"Address cannot be empty"**.
- Enter an address with disallowed chars (e.g. `Flat #4 @home`) → Continue.
- ✅ Error: **"Special characters are not allowed"** (distinct from the empty message).
- Repeat for address line 2.
- Enter a valid address (`12 MG Road, Apt 3`) → ✅ passes.

### 3. E12 — Savings first
- KYC → Bank → Account type dropdown.
- ✅ A **Savings** option appears **first** in the list; remaining types keep order.

### 4. E13 — nominee identity doc number
- Nominee → select an Identity document → doc-number field.
- ✅ Placeholder reads **"Enter document number"** (not "John Honai").
- Type lowercase → ✅ renders **UPPERCASE**.
- ✅ Exactly **one** asterisk on the field label (not two).
- Repeat for the **guardian** doc-number field (minor nominee).

### 5. E7 — nominee pincode auto-populate
- Nominee → Address → Country = India → enter a valid 6-digit pincode (e.g. `560001`).
- ✅ **State and City auto-fill** without manual selection.
- ⚠️ **Watch the State field specifically** — port sets `state_name` from the lookup; if State shows blank while City fills, flag it (response may not return `state_name`; address-detail.js resolves state by id only).
- Repeat for the **guardian** pincode field.

### 6. E8 — "Same as customer address" toggle
- Precondition: complete the customer's own permanent address earlier in onboarding (so SIGNUP_PROGRESS holds it).
- Nominee → adult address block.
- ✅ A **"Same as customer address"** checkbox toggle appears above the Country dropdown.
- Tap it → ✅ checkbox fills (primary color), and **Country / Address line 1 / State / City / Pincode copy** from the customer's permanent address.
- ✅ Toggle is **hidden** when no customer address is on file (e.g. fresh flow).

### 7. is_mandate_sip — SIP success without polling  *(backend-dependent — B1 live)*
- Precondition: customer with an **active bank mandate**.
- Start a **SIP** (mf / goal / basket) that is paid via the mandate.
- ✅ App shows **success immediately** ("SIP activated… first installment debited via mandate"), navigates to Orders.
- ✅ **No** payment webview/UPI launch, **no** poll-timeout "investment failed" toast.
- Backend response carries `data.is_mandate_sip = true` and `sip_status = ACTIVE`.

### 8. 'goal' async payment-URI poll  *(backend-dependent — endpoints live)*
- Start a **goal** investment (one-time or SIP) that returns `payment_url=null` inline (FP generates UPI URI async).
- ✅ App **polls** `goal/payment/get-uri/{order_id}` and launches UPI/webview once the URI is ready (same as basket/mf) — **not** "Payment URL not found".

### Regression — non-mandate path unchanged (B1 safety)
- Start a **non-mandate** SIP and a **lumpsum** purchase.
- ✅ Behaviour identical to before B1 — payment URL still generated, normal UPI/netbanking flow, no new errors.

---

## Known notes
- **E7 state_name:** possible blank State on autopopulate — verify on build (see item 5). Frontend-only.
- **E8:** color constants `CARBON_GREY`/`colorCarbonGrey` confirmed present in `App/Theme`. Wiring fixed in `e4d0c5f`.
- B1 is **additive** on the backend (new `is_mandate_sip`/`sip_status` fields); existing/older app builds ignore them — live app unaffected.
