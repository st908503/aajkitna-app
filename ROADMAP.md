# AajKitna — 90-Day Android Release Roadmap & Progress Tracker

**Working name:** AajKitna (name/trademark/domain verification pending)
**Status:** Days 0–3 verified; Day 4 implemented pending product-manager review. The tracker remains authoritative for Days 1–90.
**Target:** Day 90 public Android release, conditional on security gates, tester eligibility and Google Play review. Start date is not yet agreed. Day 0 is planning; Days 1–90 are relative calendar days.
**Capacity:** One developer, approximately 15–20 hours/week (2–3 hours/day on average); normal work commitments, ChatGPT Plus/Codex usage limits, and external approvals can delay this plan. Treat days as deliverables, not hard deadlines.

## Release scope

- Android-first, offline-first React Native / Expo / strict TypeScript personal budgeting app. No lending, payment processing, investments advice, bank-account aggregation, automatic SMS access or AI inference in the initial app.
- Core: salary-cycle cash flow, daily spending estimate, fast expense tracking, custom categories, EMI and bills, subscriptions, calendar, reminders, purchase scenarios, savings reserves, credit-card liability, refunds/reimbursements, reports, local data export/backup, Hindi + English, theme, access lock.
- Pro: advanced forecast, repayment scenario comparisons, multiple budget profiles, detailed reports; one-time unlock via Play Billing, purchase restoration; minimally scoped purchase verification service only. No ledger/cloud-sync server. If infrastructure or secure entitlement verification is not ready, postpone Pro sales rather than weaken security.
- Deferred: family sharing/cloud sync, AI assistant, real-time bank feeds, automatic SMS/inbox imports, iOS, OCR and Android widget. Revisit these after launch based on retention and demand.
- No actual customer financial data, payment credentials, signing keys, proprietary EY material, or user receipts in prompts/repos/tests/logs. Test with synthetic data.

## Schedule and gates

| Milestone | Target |
|---|---|
| Requirements approved | Day 0 |
| Foundations/security storage spike | Day 10 |
| Calculations validated | Day 14 |
| Free core completed | Day 35 |
| Pro, backup and privacy | Day 51 |
| Release candidate tested | Day 60 |
| Closed test (14 continuous days at minimum) | Days 61–74, only after criteria satisfied |
| Production access review | Days 75–81, conditional |
| Production app review and go-live | Days 82–90, conditional |

Plan for 90 days, with 14–30 additional calendar days if approval or remediation slips. Google may require additional testing/review. Start actual closed-test clock only when at least 12 testers meet the criteria; invite 15–20. App is not publicly deployed merely because an AAB is uploaded. The current Play policy requires API 36 for standard new mobile apps; recheck before submission.

**Approved Day 5 checkpoint:** Primary customer interviews and hands-on competitor validation are deferred (approved) to a Day 5 checkpoint. This checkpoint is additive to the existing Day 5 navigation/store milestone and must receive a bounded, explicit Day 5 plan; it does not change milestone numbering, release gates, or authorize external accounts/spending.

## Status and tracking

Statuses: **Not started**, **In progress**, **Implemented — unverified**, **Verified**, **Blocked**, **Deferred (approved)**. For every day, record actual date, owner, commit, PR if any, tests (command + observed result), device checks, security issues, and blockers. A status of Verified requires acceptance evidence; release-dependent days require observed Play Console evidence. Never infer tests passed or approvals granted.

| Completed and verified | Implemented — unverified | In progress | Blocked | Remaining | Verified daily milestones |
|---:|---:|---:|---:|---:|---:|
| 4 | 1 | 0 | 0 | 86 | 4/91 (4.4%) |

## Daily milestone tracker

| Day | Work item | Definition of done / evidence | Status | Actual date / commit / evidence |
|---:|---|---|---|---|
| 0 | Product discovery and approval | Approve working name, PRD, scope, release gates, target audience and budget; document competitor feedback; no implementation. | Verified | 2026-12-19 IST — PRD v0.2/product strategy approved; primary validation deferred to Day 5; no implementation. |
| 1 | Repository and conventions | Initialize Git if necessary; create AGENTS.md, PLANS.md, ROADMAP.md, PROGRESS.md, HANDOFF.md; document approved scope. | Verified | 2026-12-19 IST — documentation-only foundation accepted by product-manager review; all 12 Day 1 acceptance criteria verified. |
| 2 | Expo + TypeScript | Create project; verify pinned compatible packages, strict TS and Android target API requirement. | Verified | 2026-12-19 IST — product-manager review accepted all 15 Day 2 acceptance criteria for the approved foundation scope. Open SEC-001, ENV-001, LIC-001 and AND-001 risks remain tracked. |
| 3 | Build environment | Run app on a real device; establish Android development build, build commands and debug/release separation. | Verified | 2026-12-19 IST — product-manager review accepted all 15 revised Day 3 acceptance criteria: independent runtime, CNG debug build/APK evidence, environment remediation and approved existing-emulator smoke evidence. Emulator evidence is not physical-device or production verification. |
| 4 | Design system | Tokens, typography, responsive spacing, dark theme, reusable controls; accessibility baseline. | Implemented — unverified | 2026-12-19 IST — native token/component foundation, Expo-managed safe-area/system-appearance support, CNG debug APK rebuild, APK permission comparison, and existing-emulator checks completed. Product-manager review pending. TalkBack testing remains unverified. |
| 5 | Navigation and store setup | Navigation skeleton and demo data; begin Play developer account verification, recruit 15–20 testers. | Not started | — |
| 6 | Data model and threat model | ADR for money/date model, ledger invariants, data flow, assets, threats, mitigations and privacy. | Not started | — |
| 7 | CI and test harness | Lint, typecheck, unit tests, component tests and CI; record actual outputs. | Not started | — |
| 8 | Encrypted local storage spike | Verify SQLCipher native build and Android Keystore-backed key strategy; inspect database for plaintext. Also complete the approved deferred physical-device verification from Day 3. | Not started | — |
| 9 | Database schema and migrations | Define account, transaction, commitment, pay cycle, reserve and goal schema; transactional migrations. | Not started | — |
| 10 | Repository layer | Typed repository interfaces, parameterized queries, transactions, fixtures and integration tests. | Not started | — |
| 11 | Money primitives | Integer paise, validated amounts, formatting, rounding; test overflow and invalid input. | Not started | — |
| 12 | Pay-cycle/date engine | Custom payday, current cycle boundaries, leap years, short months, salary delay, date-only handling. | Not started | — |
| 13 | Available balance engine | Separate current funds, protected reserves and unpaid commitments; explain estimates and assumptions. | Not started | — |
| 14 | Budget engine edge cases | Rollover, overspending, missing data, late salary, changing cycle; deterministic unit tests and gate. | Not started | — |
| 15 | Onboarding design and flow | Demo-to-real setup with privacy disclosure; enter balance, expected pay, payday and commitments. | Not started | — |
| 16 | Income and pay-cycle screens | Salary, custom payday, extra recorded income and cycle reset with confirmation. | Not started | — |
| 17 | Home dashboard | Show today estimate, current balance, upcoming bills, confidence/freshness and calculation breakdown. | Not started | — |
| 18 | Expense entry | Quick add amount, category, payment source, date and note; validation and receipt-free first flow. | Not started | — |
| 19 | Expense history and editing | List, filter, search, edit, delete, undo and consistent recalculation. | Not started | — |
| 20 | Recurring expense model | Create repeat rules and future occurrences; avoid duplicate events. | Not started | — |
| 21 | Rent and recurring bills | CRUD and recurrence, due dates, mark paid, overdue, skip/reschedule and tests. | Not started | — |
| 22 | EMI module | Record loan obligations, instalment amount, due dates and remaining count; no lending. | Not started | — |
| 23 | Bill calendar | Upcoming/overdue obligations calendar; reconcile paid and outstanding amounts. | Not started | — |
| 24 | Local notifications | Permission-aware reminder scheduling, opt-outs, rescheduling, and no sensitive lock-screen amounts by default. | Not started | — |
| 25 | Category budgets | Flexible spending limits, custom categories and progress with accessible labels. | Not started | — |
| 26 | Purchase simulator | Compare hypothetical purchase before/after daily allowance and remaining balance; no ledger mutation. | Not started | — |
| 27 | Savings goals and buffers | User-defined goals and protected amounts; no over-allocation or double-counting. | Not started | — |
| 28 | Weekly and cycle reports | Spending categories, trends and breakdowns; test report totals against ledger. | Not started | — |
| 29 | Subscriptions tracker | Recurring subscriptions, renewal reminders, price edits and cancellation tracking. | Not started | — |
| 30 | Credit-card liability model | Separate expense recognition, credit liability, statement dues and payment settlement; test no double-count. | Not started | — |
| 31 | Credit-card tracker UI | Record card purchases/dues/payment; exclude credit limit from spendable cash. | Not started | — |
| 32 | Refunds and reimbursements | Track expected and received amounts separately; credit only on actual receipt; correct partial refunds. | Not started | — |
| 33 | Quick-entry enhancements | Recent categories, templates and shortcuts; measure entry speed on an actual phone. | Not started | — |
| 34 | Cash reconciliation | Allow balance adjustment with explanation; display last reconciliation date and inconsistent inputs. | Not started | — |
| 35 | Core UX gate | Verify all core flows offline; performance and usability feedback; fix blockers before premium scope. | Not started | — |
| 36 | Premium scenarios engine | Compare alternative expenses/income changes without overwriting records; deterministic results. | Not started | — |
| 37 | Cash-flow forecasting | Timeline of recorded and expected events; distinguish forecast from real funds; low-balance warning. | Not started | — |
| 38 | Debt scenario calculations | User-specified rate and terms, repayment comparisons, disclose assumptions; test zero/rate/term edge cases. | Not started | — |
| 39 | Advanced reports | Cycle comparisons and configurable summaries; test filters and totals. | Not started | — |
| 40 | Multiple budget profiles | Separate datasets by profile, explicitly switch, test isolation and exports. | Not started | — |
| 41 | Privacy/settings | Permission explanations, notification controls, deletion and privacy policy link; no mandatory accounts. | Not started | — |
| 42 | Biometric/app lock | OS biometric/device credential integration, inactivity timeout and failure handling; never log credentials. | Not started | — |
| 43 | Backup and export design | Choose user-controlled encrypted backup; disclose plaintext CSV sensitivity; separate keys and recovery plan. | Not started | — |
| 44 | Backup implementation | Encrypt/authenticate backup using vetted libraries; handle cancellation, errors and secure temporary files. | Not started | — |
| 45 | Restore and export | Validate backups, schema, wrong passphrase, corruption, atomic restore and exported CSV sanitization. | Not started | — |
| 46 | Localized interface | Hindi and English strings, Indian currency/date formatting, font scaling, screen reader checks. | Not started | — |
| 47 | Data leakage review | Review logs, crash payloads, clipboard, screenshots/app switcher, Android backup exclusions and permissions. | Not started | — |
| 48 | Monetisation design | Pro one-time entitlement scope, pricing experiment, Play Console product and restore UX; no dark patterns. | Not started | — |
| 49 | Play Billing integration | Compatible billing library and test purchase flow; do not grant entitlement for pending purchase. | Not started | — |
| 50 | Entitlement verification service | Implement minimal secure purchase-token validation; no financial ledger data or server secrets in app; evaluate hosting cost. | Not started | — |
| 51 | Billing lifecycle and recovery | Test acknowledged purchases, restore, offline entitlement policy, refunds/revocation, errors and duplicate callbacks. | Not started | — |
| 52 | Financial calculation audit | Independent review of engine, reference cases, properties/invariants, fixture-based regression. | Not started | — |
| 53 | Security review | Map applicable OWASP MASVS controls; dependency/secret scan; test storage, auth, platform, privacy and network. | Not started | — |
| 54 | Security remediation | Resolve critical/high findings and rerun controls; if necessary, extend schedule or commission independent review. | Not started | — |
| 55 | End-to-end tests | Cover onboarding, expense, bills, EMI, scenario, lock, backup/restore and billing with fake data. | Not started | — |
| 56 | Real-device matrix | Test Android versions/devices, low-memory, offline, timezone/date changes, process death and upgrade. | Not started | — |
| 57 | Performance and accessibility | Profile launch and lists, font scaling, screen readers, contrast, touch targets and Hindi layout. | Not started | — |
| 58 | Store and privacy materials | Publish support/privacy pages; accurate Data safety and financial features declaration; listing, screenshots, content rating. | Not started | — |
| 59 | Internal Play testing | Signed AAB, Play App Signing, target API compliance, internal testers, release checklist; verify version and no debug secrets. | Not started | — |
| 60 | Release candidate gate | Confirm all critical flows and security gates; obtain genuine feedback; submit closed-test candidate. | Not started | — |
| 61 | Closed test: day 1 | Begin 14-day clock only after at least 12 eligible testers have opted in continuously; record tester count. | Not started | — |
| 62 | Closed test: day 2 | Collect onboarding friction and device feedback; preserve testing continuity. | Not started | — |
| 63 | Closed test: day 3 | Review expense entry usage and errors; reproduce issues using synthetic records. | Not started | — |
| 64 | Closed test: day 4 | Review budget correctness with testers; track bugs and regression evidence. | Not started | — |
| 65 | Closed test: day 5 | Validate EMI, recurring bills and reminders; correct non-breaking issues. | Not started | — |
| 66 | Closed test: day 6 | Review purchase simulator and forecasts; improve estimate labels. | Not started | — |
| 67 | Closed test: day 7 | Midpoint: review D7 use, feedback, opt-in count and privacy controls. | Not started | — |
| 68 | Closed test: day 8 | Test backup/restore and update migrations across release candidates. | Not started | — |
| 69 | Closed test: day 9 | Evaluate free vs Pro value with voluntary pricing feedback; no promised savings. | Not started | — |
| 70 | Closed test: day 10 | Review purchase restoration and entitlement behavior in license test environment. | Not started | — |
| 71 | Closed test: day 11 | Run real-device, offline and accessibility regressions; review dependency updates. | Not started | — |
| 72 | Closed test: day 12 | Resolve remaining pilot feedback; keep feature scope frozen. | Not started | — |
| 73 | Closed test: day 13 | Collect feedback summaries and check opt-in continuity; prepare production-access answers. | Not started | — |
| 74 | Closed test: day 14 | Verify full continuous 14-day eligibility in Play Console; record evidence and tester engagement. | Not started | — |
| 75 | Production access application | Apply only when eligible; accurately describe test coverage and feedback; keep testing active. | Not started | — |
| 76 | Review buffer 1 | Review release notes, known issues, support and privacy pages; do not mark deployed. | Not started | — |
| 77 | Review buffer 2 | Finalize support workflow, FAQ and user data deletion/recovery instructions. | Not started | — |
| 78 | Review buffer 3 | Run security and calculation checks on final release build; verify third-party data handling. | Not started | — |
| 79 | Review buffer 4 | Verify store assets, package/version, Play Billing product and declaration accuracy. | Not started | — |
| 80 | Review buffer 5 | Prepare launch checklist and incident-response steps; maintain tester access. | Not started | — |
| 81 | Production access checkpoint | Confirm actual approval; respond to any requests for more testing; shift timeline if not approved. | Not started | — |
| 82 | Production submission | Submit final reviewed AAB to production after access approval and release sign-off. | Not started | — |
| 83 | Store review buffer 1 | Monitor actual Play Console status; handle review requests or defects. | Not started | — |
| 84 | Store review buffer 2 | Verify product documentation and support contact; prepare launch announcement. | Not started | — |
| 85 | Store review buffer 3 | Prepare optional calculator landing page/organic discovery plan; no paid ads. | Not started | — |
| 86 | Store review buffer 4 | Validate readiness of support, release notes and purchase handling; monitor status. | Not started | — |
| 87 | Store review buffer 5 | If approved, smoke-test real production install on clean devices; otherwise keep pending. | Not started | — |
| 88 | Production validation | Confirm public listing and production-install flow when live; verify free and purchased features. | Not started | — |
| 89 | Launch monitoring | Review Android vitals, support and bug feedback; no collection of financial values in telemetry. | Not started | — |
| 90 | Release closeout | Only mark launched when public Play listing and production install are independently verified; document unresolved risks and patch backlog. | Not started | — |

## Day-by-day working loop

1. **ChatGPT product/architect session:** review the latest HANDOFF.md, progress and candidate task; draft no more than one bounded day’s requirements, acceptance checks, test cases and risks. Use ChatGPT for market/product/UX decisions or explaining code; save decisions in repo docs.
2. **Codex planning:** open the same local Git repository. Instruct Codex to read AGENTS.md, PLANS.md, ROADMAP.md, PROGRESS.md and HANDOFF.md, inspect actual source, then propose a scoped plan. Approve it before changes; use the current milestone only.
3. **Codex implementation:** run relevant lint, typecheck, unit/integration tests; record actual output. Commit reviewed changes. Never let Codex invent passing tests. Do not supply secrets or personal financial records.
4. **Developer verification:** test on a physical Android device; inspect diff, financial arithmetic and sensitive-data handling. Use a separate review pass for security-critical code. Resolve errors or record blocked state.
5. **Codex handoff:** update progress, acceptance evidence, ADRs if applicable, commit and HANDOFF.md. Copy the handoff into the product chat. If incomplete, the next session addresses blockers first. Do not treat the two chats as automatically synchronized.
6. **ChatGPT review:** reconcile evidence, identify gaps, approve or reject completion, draft next milestone. Use Instant for routine planning/summaries and reserve higher reasoning/Codex allowance for implementation and difficult reviews; check Settings > Usage. Never equate usage allowance to unlimited code generation.

### Persistent repository files

- AGENTS.md — rules and scope; no feature creep, test evidence, security and privacy instructions.
- PLANS.md — milestone planning, change strategy, acceptance criteria and execution checkpoints.
- ROADMAP.md — copy this tracker here; one authoritative roadmap.
- PROGRESS.md — daily status ledger, metrics and blockers; updated after verification.
- HANDOFF.md — concise current state and next step; used across sessions.
- docs/PRD.md, docs/ARCHITECTURE.md, docs/FINANCE_RULES.md, docs/SECURITY.md, docs/RELEASE_CHECKLIST.md, docs/ADR/ — created on relevant days.

### ChatGPT daily prompt

```text
Act as AajKitna's product manager and architecture reviewer.
Read the latest HANDOFF.md and relevant roadmap/progress excerpt below.
Do not assume work is completed if evidence is missing.
For the next approved milestone, return: goal, exact scope/non-scope,
acceptance criteria, expected tests, security/privacy implications,
dependencies, blockers and a concise implementation brief for Codex.
Do not generate application code unless asked. Preserve the Day 0 baseline.
Do not include real customer or employer data.
```

### Codex daily prompt

```text
Read AGENTS.md, PLANS.md, ROADMAP.md, PROGRESS.md and HANDOFF.md.
Inspect the actual repo and report discrepancies. Work on only the approved
Day N milestone. First propose a short implementation plan and tests; wait for
approval before implementation. Follow strict TypeScript, the financial
invariants, modular architecture, privacy requirements, and existing conventions.
Use synthetic data. Do not introduce paid services, secrets, new permissions,
cloud storage, or extra features without approval. Run actual quality checks
and relevant tests; document exact results, failures, device checks and residual
risks. Update PROGRESS.md and HANDOFF.md, and report changed files and commit.
Do not mark Verified if acceptance evidence is incomplete.
```

### End-of-day handoff template

```markdown
# Handoff — AajKitna
- Day / date:
- Git branch and commit:
- Milestone status:
- Completed deliverables:
- Changes (files / ADRs):
- Test commands and observed results:
- Manual device test (device / scenario / result):
- Security/privacy checks + findings:
- Financial calculation checks:
- Blockers / risks / remaining work:
- Next approved milestone:
- Roadmap updates:
```

## Mandatory release checklist

- [ ] Correct deterministic finance engine: current funds not confused with expected income, no double counting, rounding and date boundaries, protected reserves and obligations, negative balances and stale data.
- [ ] Encrypted DB, protected key handling, lock behavior and backup/restore tested; sensitive data absent from logs, analytics, crash payloads and unintended OS backups.
- [ ] No unnecessary permissions, bank/SMS access, destructive restore without confirmation, debug secrets or misleading financial promises.
- [ ] Apply relevant OWASP MASVS controls on storage, cryptography, auth, network, platform, code, privacy and resilience; document actual evidence and residual risks. Not a certification. Resolve critical/high findings; seek independent review if needed.
- [ ] Audit dependencies, signing/release configuration and app update migrations. No known critical bugs or data loss.
- [ ] Play Billing purchase and entitlement verification, acknowledgement, pending/refund/recovery behavior and no sensitive records sent to verifier. Disable paid features if this gate fails.
- [ ] Privacy policy, support channel, Data safety and Financial features declarations accurate; applicable legal/compliance review before publishing. Check all current Play requirements including target API.
- [ ] Closed test meets actual tester eligibility/engagement; production access approved; production app version approved and verified from Play Store.
- [ ] Post-release support/incident response and rollback/patch plan ready.

## Reference documentation (checked during planning on 19 Dec 2026)

- Google Play new personal account testing: https://support.google.com/googleplay/android-developer/answer/14151465
- Google Play target API: https://support.google.com/googleplay/android-developer/answer/11926878
- Google Play review buffers: https://support.google.com/googleplay/android-developer/answer/9859654
- Google Play app content: https://support.google.com/googleplay/android-developer/answer/9859455
- Google Play financial features: https://support.google.com/googleplay/android-developer/answer/13849271
- Android Play Billing: https://developer.android.com/google/play/billing/integrate
- OWASP MASVS: https://mas.owasp.org/MASVS/
- Codex workflow: https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex
- Plus limits: https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits

All dates and technical choices are proposed, not a guarantee of compliance, security, market success or approval. Recheck policies/dependencies at build and launch. No project code, account setup or deployment has been performed yet.
