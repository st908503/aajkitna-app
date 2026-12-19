# AajKitna Repository Instructions

## Delivery discipline

- Work on exactly one approved milestone at a time; do not advance without explicit approval.
- Before changing files, inspect the repository and relevant documentation, identify affected files, risks and blockers, propose a plan, and wait for approval.
- Preserve existing functionality and files. Avoid scope creep and unapproved architectural changes.
- Update relevant documentation and `HANDOFF.md` after each development session. A milestone is Verified only with actual acceptance evidence.

## Engineering conventions

- Use React Native with Expo and strict TypeScript when application work is approved.
- Keep architecture modular and separate UI, business logic and persistence. Prefer simple reusable components and utilities over unnecessary abstractions.
- Operate offline first. Persistent financial data requires encryption and device-backed key management; implementation choices require an approved future decision.
- Review dependency compatibility, licensing and known vulnerabilities before adding dependencies.
- Do not introduce paid services, external accounts, credentials, cloud infrastructure or permissions without explicit developer approval.

## Financial engineering invariants

- Represent money in validated integer paise. Financial calculations must be deterministic, explainable and independently testable.
- Expected salary, pending refunds and credit-card limits are not actual available cash.
- Distinguish paid from unpaid commitments. Do not double-count expenses, card repayments or commitments.
- Protected savings are not discretionary funds. Purchase simulations must never mutate the ledger.
- Identify missing or stale information and state that spending estimates are not affordability guarantees.

## Security and privacy

- Apply applicable OWASP MASVS controls proportionately; do not claim certification or absolute security.
- Never hardcode secrets or encryption keys. Use vetted cryptography and parameterized database queries.
- Use synthetic development and test data only. Never request, store in the repository, log, or expose banking credentials, UPI PINs, actual customer financial information, or other sensitive financial data.
- Do not place sensitive financial data in logs, analytics, telemetry, crash reports, or unnecessary network requests.
- Minimize permissions and validate all financial inputs and imported files.

## Verification

- Run relevant checks and report their actual commands and observed results. Never invent test, device, commit, security, or deployment evidence.
- Record unresolved issues and blockers. Follow the status definitions in `PROGRESS.md`.
