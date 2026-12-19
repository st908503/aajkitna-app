# AajKitna

AajKitna is an Android-first, offline-first personal finance planning application for Indian salaried professionals. It helps people plan discretionary spending around salary cycles, rent, EMIs, bills and protected savings.

## Project status

Days 0–3 are verified. Day 4 establishes a temporary, native design-system showcase; it does not contain financial data, business logic, navigation, persistence, analytics, or backend integration.

## Development runtime

Use Node.js `24.24.0` for this project, as specified by [`.nvmrc`](.nvmrc). Day 3 verified the independent keg-only runtime at `/opt/homebrew/opt/node@24/bin`; do not use the global Node runtime for AajKitna commands. The verified toolchain is npm `11.21.3`, Expo SDK 58 (`expo@58.1.4`), React `19.3.0`, React Native `0.88.2`, TypeScript `6.0.3`, Expo Dev Client `58.0.23`, and Zulu JDK `17.0.18`.

```sh
export PATH="/opt/homebrew/opt/node@24/bin:$PATH"
export JAVA_HOME="/Library/Java/JavaVirtualMachines/zulu-17.jdk/Contents/Home"

npm install
npm run typecheck
npx expo install --check
npx expo prebuild --platform android --no-install
(cd android && ./gradlew assembleDebug)
npx expo start --dev-client
```

The generated `android/` directory and its artifacts are intentionally ignored under Expo Continuous Native Generation. Re-run prebuild when native dependencies or app configuration change; do not manually edit generated native files without an approved exception.

The existing authorised emulator was used for the Day 3 development-build smoke test; do not create or use an additional emulator. Physical-device verification is deferred (approved) to Day 8. The Day 3 debug APK is not production-signed and may rely on Metro; it does not prove production offline behavior or production permission posture.

Day 4 adds Expo-managed safe-area support and System UI appearance support. After a native dependency or `app.json` change, regenerate and rebuild the ignored Android project before installing the development build:

```sh
export PATH="/opt/homebrew/opt/node@24/bin:$PATH"
npx expo prebuild --platform android --no-install
(cd android && ./gradlew assembleDebug)
npx expo run:android --device
```

See [the design-system foundation](docs/DESIGN_SYSTEM.md) and ADR-0003 for tokens, component contracts, and accessibility constraints.

## Documentation

- [Roadmap](ROADMAP.md) — authoritative 90-day schedule and release gates.
- [Progress](PROGRESS.md) — evidence-based milestone ledger.
- [Plans](PLANS.md) — planning, approval, change-control and review conventions.
- [Product requirements](docs/PRD.md) — approved PRD v0.2 and explicitly labeled hypotheses.
- [Architecture decision records](docs/ADR/README.md) — ADR format and decision register.

## Working rules

Work on one explicitly approved milestone at a time. All development and test fixtures must use synthetic data. See [AGENTS.md](AGENTS.md) for persistent repository instructions.
