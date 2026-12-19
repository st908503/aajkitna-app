# ADR-0001: Expo SDK 58 and Node 24 Foundation

- Decision ID: ADR-0001
- Status: Accepted for Day 2 foundation
- Review date: Day 3 build-environment milestone

## Context

AajKitna requires an Android-first React Native/Expo application with strict TypeScript and no unapproved dependencies. Day 2 requires a minimal, stable Expo project, not a native Android build. The host default was Node 25.5.0, which is end-of-life; an existing Node 24.24.0 runtime bundled with the ChatGPT application was available without changing the global environment.

## Options considered

1. Use Expo SDK 59 beta/next packages.
2. Use stable Expo SDK 58 with the official `blank-typescript@sdk-58` template.
3. Hand-configure React Native without the Expo template.
4. Install or make Node 25 the project runtime.

## Decision

Use the official `blank-typescript@sdk-58` template with npm and the existing Node 24.24.0 runtime, recorded in `.nvmrc`. Select the template-resolved set: Expo `58.1.4`, React `19.3.0`, React Native `0.88.2`, expo-status-bar `58.0.6`, TypeScript `6.0.3`, and @types/react `19.3.4`. Preserve the template's `index.ts` entry point and use `main: index.ts`.

## Rationale

SDK 58 is the approved stable baseline and aligns with React Native 0.88 and React 19.3.0. SDK 59 was excluded because the approved milestone prohibits beta/canary/experimental SDK selection. The blank TypeScript template provides the smallest supported entry structure without navigation or extra libraries. Node 24 is preferred over the installed Node 25 and requires no global change.

## Consequences

- `package-lock.json` is committed and npm is the only package manager.
- TypeScript extends `expo/tsconfig.base` with `strict: true`; `npm run typecheck` runs `tsc --noEmit`.
- App metadata is AajKitna / `aajkitna` / `0.0.1` with provisional Android package `com.aajkitna.dev`.
- SDK 58 documentation identifies Android minimum API 24, compile SDK 37 and target SDK 36. Google Play requires API 36 or higher for current new-app submission; this is documented compatibility, not native-binary verification.
- Node 24 is currently a ChatGPT-bundled runtime, not a project-managed installation. A supported Node 24 installation/version manager may be needed for independent developer environments; no installation or global configuration was changed.

## Security implications

No credential, encryption, financial-data, telemetry, backend or permission dependency was added. `node_modules`, `.expo` and `dist` remain ignored. Full and production-only npm audits each report three moderate transitive findings: `minimatch` glob amplification through `@expo/fingerprint` and `expo`. npm suggests a downgrade to Expo SDK 52, which is incompatible with the approved baseline; no forced or automatic audit fix was applied.

## Verification evidence

- Node 24.24.0 and npm 11.8.0 were used for project operations.
- `npm ls --depth=0` resolved the selected dependencies.
- `npm run typecheck` passed.
- Online `npx expo install --check` reported dependencies up to date.
- `npx expo-doctor` passed 20/20 checks.
- `npx expo config --type public` confirmed the public app metadata.
- `npx expo export --platform android --output-dir dist` succeeded, producing an Android JavaScript bundle only.
- Native Android compilation, APK/AAB generation, device checks and final target-SDK verification remain deferred to Day 3.
