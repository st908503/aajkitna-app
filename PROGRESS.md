# AajKitna Progress

Status vocabulary: **Not started**, **In progress**, **Implemented — unverified**, **Verified**, **Blocked**, **Deferred (approved)**. Verified requires actual acceptance evidence.

| Item | Status | Actual date | Evidence, blockers and remaining work |
|---|---|---|---|
| Day 0 — product discovery and approved product strategy | Verified | 2026-12-19 IST | Product owner approved PRD v0.2, working name, audience, offline Android direction, ₹3,000 planning ceiling, and Day 0 decisions. Supporting desktop research is in the Day 0 addendum; it is not proof of product-market fit. |
| Primary market validation | Deferred (approved) | 2026-12-19 IST | Interviews and hands-on competitor validation deferred to a Day 5 checkpoint. No primary interviews or hands-on testing have been performed. |
| Formal name and trademark clearance | Not started | — | Working name AajKitna only; trademark and domain availability are unverified. |
| Pricing and willingness to pay | Not started | — | ₹199/₹399 one-time Pro prices are unverified commercial hypotheses, not forecasts. |
| Day 1 — repository and conventions | Verified | 2026-12-19 IST | Product-manager review accepted all 12 Day 1 acceptance criteria. Documentation-only repository foundation and verification evidence confirmed. |
| Day 2 — Expo + TypeScript | Verified | 2026-12-19 IST | Product-manager review accepted all 15 Day 2 acceptance criteria for the approved foundation scope. SDK 58, strict type checking, Expo compatibility/configuration checks and Android JavaScript export are verified. Native Android verification remains Day 3 work. |
| Day 3 — local Android development build | Verified | 2026-12-19 IST | Product-manager review accepted all 15 revised Day 3 acceptance criteria. Independent Node 24.24.0, environment remediation, CNG debug build/APK inspection and approved existing-emulator smoke evidence are verified. Emulator evidence does not constitute physical-device or production verification; physical-device verification remains Deferred (approved) to Day 8. |
| Day 4 — design system and UI foundation | Implemented — unverified | 2026-12-19 IST | Implemented the native strict-TypeScript token/theme layer, five reusable UI components, temporary showcase, automatic Android appearance configuration, two Expo-managed dependencies, documentation and CNG debug APK build. Existing-emulator checks covered actual light/dark system appearance, synthetic input, loading/disabled protections, scroll, safe area, background/foreground, Hindi/INR rendering and screenshots. Product-manager review is pending; TalkBack verification is not yet evidenced. |
| Days 5–90 | Not started | — | No Day 5 or later work is authorized. |

## Current blockers and deferred decisions

- SQLCipher/SQLite encryption implementation, backup encryption design and authentication/app-lock policy are intentionally deferred. Expo SDK 58 and its documented Android API baseline are recorded in ADR-0001; native Android verification remains AND-001.
- Day 5 primary validation is a checkpoint; its exact execution requires an approved Day 5 scope.

## Open risks

- **SEC-001 — accepted temporarily for local development only:** `minimatch@10.2.6` is transitive through `@expo/fingerprint`; advisories are GHSA-g3hv-75wg-m249 / CVE-2026-118764 and GHSA-c859-jr93-m5j4 / CVE-2026-140006. Recheck on Day 7 and during Day 53 security review. Production release requires separate risk resolution or an explicitly approved, evidence-based risk decision.
- **ENV-001 — resolved:** Independently managed keg-only Homebrew Node 24.24.0 was established and verified for AajKitna. The global Node 25 linkage incident was remediated by an approved targeted upgrade to Node 26.15.1; old kegs were preserved.
- **LIC-001:** Complete distributed-dependency licensing review before production release.
- **AND-001 — physical-device verification deferred (approved):** Native Android debug compilation, generated manifest/APK metadata and existing-emulator smoke checks are complete. Physical-device install, launch, Metro, reload, lifecycle and crash smoke checks are deferred to Day 8 encrypted-storage milestone.
- **AND-002:** Native permission minimisation requires mandatory review on Day 47 and Day 59. The Day 3 debug/development-client APK declares development/network permissions that are not production permission approvals; inspect the generated production manifest and remove unnecessary permissions before release.
