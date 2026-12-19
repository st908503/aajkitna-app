# AajKitna

AajKitna is an Android-first, offline-first personal finance planning application for Indian salaried professionals. It helps people plan discretionary spending around salary cycles, rent, EMIs, bills and protected savings.

## Project status

Day 2 Expo and TypeScript foundation is implemented pending review. The project contains only a minimal technical welcome screen; it does not contain financial data, business logic, navigation, persistence, analytics, or backend integration.

## Development runtime

Use Node.js `24.24.0` for this project, as specified by [`.nvmrc`](.nvmrc). The verified Day 2 toolchain is npm `11.8.0`, Expo SDK 58 (`expo@58.1.4`), React `19.3.0`, React Native `0.88.2`, and TypeScript `6.0.3`.

```sh
npm install
npm run typecheck
npx expo start
```

No native Android build has been performed or verified at Day 2.

## Documentation

- [Roadmap](ROADMAP.md) — authoritative 90-day schedule and release gates.
- [Progress](PROGRESS.md) — evidence-based milestone ledger.
- [Plans](PLANS.md) — planning, approval, change-control and review conventions.
- [Product requirements](docs/PRD.md) — approved PRD v0.2 and explicitly labeled hypotheses.
- [Architecture decision records](docs/ADR/README.md) — ADR format and decision register.

## Working rules

Work on one explicitly approved milestone at a time. All development and test fixtures must use synthetic data. See [AGENTS.md](AGENTS.md) for persistent repository instructions.
