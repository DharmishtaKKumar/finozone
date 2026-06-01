# MFnxt v1.0.15 — Release Notes & QA Checklist

**Date:** 2026-06-01
**Branch to build from:** `rn-version-update`
**Version:** iOS `MARKETING_VERSION = 1.0.15` · Android `versionName "1.19"` (`versionCode 19`)
**Status:** Backend changes are LIVE on prod; FE build pending.
**Last-verified:** 2026-06-01

> ⚠️ **iOS/Android version mismatch:** iOS marketing version is `1.0.15`, Android `versionName` is `1.19`. Decide whether to align before publishing (store listings + crash-reporting will show different strings otherwise).

---

## 0. Pre-flight (must be true before this build matters)

- [x] **Backend deployed** (`finvesto-nse-ba-ondc-prod`, commits `c7e6515` + `f2cbc79`):
  - `/baskets/v2/invest` (SIP) returns `200 + order_id + payment_status:"pending_first_installment"` instead of a 400 when FP's first installment lags. **This is what unblocks basket SIP purchase** — the old build shows "server outage" because it predates the `get-uri` polling.
  - SIP cancellation rerouted NSE→FP (v1 + v2); cancellation-reason dropdown seeded (FP codes).
  - Basket 11 (Growth Plus) dead fund swapped to an active ISIN.
- [ ] **Basket 12 (Momentum) still has a dead fund** (`INF109KC16U1`) — **purchasing Basket 12 will still fail** until the Nippon ISIN is confirmed + swapped. QA: expect Basket 12 to error; don't file as a new bug.
- [ ] (Optional) PR `pan-dob-strict-gate → rn-version-update` to pull in nominee commit `5961dc2`. Not required for the basket fix.

---

## 1. What's in this build (release notes)

**Investments**
- Basket & single-fund **SIP purchase**: async ONDC payment flow — `/invest` returns `order_id`, app polls `get-uri` until the UPI URI is ready, then launches the UPI app. Fixes the false "server outage" on basket SIP.
- **SIP cancellation**: reason dropdown now populated; cancellation goes through FP.
- "Allow purchase from basket-detail" entry point.

**Onboarding / KYC**
- DOB collected on the PAN screen and sent to `/check-pan` (strict PAN+DOB gate).
- Removed the duplicate DOB step.
- India defaulted for Country of Birth + Nationality; country search auto-focus.
- Pincode auto-populate (sets city **name** + id; overwrites stale state/city on change).
- PAN screen lock; KYC card redesign; home KYC banner no longer re-mounts on tick.

**Accessibility / UI**
- Dropdowns: 4-channel selection cues (bg + bold text + left bar + check + a11yState) — for older/colourblind users.
- Address form: keyboard "next" chain (pincode → state / city → done).
- Orders: filter sheet (goal + status + payment chips).
- Toasts: up to 3 lines (no more truncation of long messages).

**Platform**
- **React Native 0.81.2 migration** (major — see regression section).
- iOS build fixes: pod install (glog/DoubleConversion modular headers), Hermes dSYM, Xcode 26 (`FMT_USE_CONSTEVAL=0`).

---

## 2. QA Checklist

### 2A. CRITICAL — Investment flows (pair with today's backend deploy)

**Basket SIP purchase (the headline fix)**
- [ ] Open a **clean** basket (7 Emergency / 8 Secured / 9 Stable / 10 Growth / **11 Growth Plus**), set SIP amount + date, ensure mandate is approved.
- [ ] Tap **Invest** → UPI → select an installed UPI app.
- [ ] Expect: loader → app polls `get-uri` → UPI app launches for the first installment. **No "server outage" toast.**
- [ ] Complete payment → returns to app → SIP shows in Active SIPs.
- [ ] **Negative:** if FP is slow, app should keep polling (up to ~60s) then show "Taking longer than expected. Please retry from orders." — NOT "server outage".
- [ ] **Do NOT retry on any error** during testing — confirm a single tap creates a single SIP (no duplicates) in Active SIPs.
- [ ] **Basket 12 (Momentum):** expected to FAIL (known dead fund) — verify it errors gracefully, then stop.

**Single-fund SIP purchase**
- [ ] Same async UPI polling path as basket. Verify launch + completion.

**Lumpsum (basket + single fund)**
- [ ] Verify UPI + netbanking payment URL flow still works (regression — async URI polling shared code path).

**SIP cancellation (backend live today)**
- [ ] Active SIPs → Cancel → **reason dropdown shows options** (not "No data found").
- [ ] Pick a reason → Continue → "SIP cancelled successfully"; SIP moves to Cancelled tab.
- [ ] Verify a SIP whose first installment hasn't run **can** be cancelled (the old "first installment not completed" block is removed).
- [ ] Mandate / netbanking edge: cancelling does not error with an NSE message.

### 2B. Onboarding / KYC (new strict gate + pincode)
- [ ] New user: PAN screen now asks **DOB**; wrong DOB for the PAN is rejected at `/check-pan`.
- [ ] No duplicate DOB step later in the flow.
- [ ] Country of Birth + Nationality default to **India**; country search box auto-focuses and filters.
- [ ] Pincode entry auto-fills **city (name shown, not just id)** + state; changing pincode overwrites the previous state/city (no stale values).
- [ ] PAN field locks after capture; KYC cards render correctly; home KYC banner doesn't flicker/re-mount.
- [ ] Existing KYC'd user: no regression in onboarding resume.

### 2C. Accessibility / UI
- [ ] Dropdowns (countries, generic picker): selected item shows bg + bold + left bar + check; readable for older users; screen-reader announces selected state.
- [ ] Address form: keyboard "next" jumps pincode → state (non-India) and city → done.
- [ ] Orders filter sheet: goal + status + payment chips filter correctly; clear/reset works.
- [ ] Long toast messages show up to 3 lines (not truncated).

### 2D. REGRESSION — RN 0.81.2 migration (test broadly; this is the risk area)
> Per the Play Store deadline note, **file upload/download is the top regression risk** after the AVD/RN upgrade.
- [ ] **KYC document upload** (PAN/proof/photo/signature) — capture, gallery pick, and upload to backend all work on **Android and iOS**.
- [ ] **Report download / open** (statements, CAS, any in-app PDF) — downloads and opens.
- [ ] **WhatsApp / share** of reports (if present).
- [ ] App cold start, login, biometric/PIN, push-notification tap-through.
- [ ] Webview screens (payment, esign, netbanking) load and post back.
- [ ] Deep links / navigation stack (esp. modal screens: invest, cancel-sip, manage-nominee).
- [ ] Camera / permissions prompts behave on Android 13+ and iOS.
- [ ] No Hermes/JSC crash on launch; check Crashlytics after install.

### 2E. Platform / build smoke
- [ ] iOS: `pod install` clean, builds in Xcode 26, dSYM uploaded (Crashlytics symbolication).
- [ ] Android: release build installs; versionCode/versionName correct in Play Console.
- [ ] Both: app icon, splash, version string display.

---

## 3. Sign-off

| Area | Tester | Device/OS | Result |
|---|---|---|---|
| Basket SIP purchase | | | |
| Single-fund SIP | | | |
| Lumpsum | | | |
| SIP cancellation | | | |
| KYC / onboarding | | | |
| File upload/download (RN regression) | | | |
| iOS build/install | | | |
| Android build/install | | | |

**Known-open at release:** Basket 12 (Momentum) dead fund; iOS↔Android version-string mismatch; nominee commit `5961dc2` only in if the optional PR is merged.
