# ADR-0002: Continuous Native Generation for Android Development Builds

- Decision ID: ADR-0002
- Status: Accepted for Day 3 development builds
- Review date: Day 8 encrypted-storage spike and every native dependency/configuration change

## Context

AajKitna needs a local Android development build for Expo SDK 58 without hand-maintaining native Android source. The project uses Expo Dev Client for native development features. Generated Android code must not be committed or manually edited without an approved exception.

## Options considered

1. Use Expo Go without a custom development client.
2. Commit and manually maintain the generated Android project.
3. Use Expo Continuous Native Generation (CNG), generating Android only when native dependencies or app configuration require it.

## Decision

Use Expo CNG with `npx expo prebuild --platform android --no-install`. Generate only `android/`, keep it ignored by Git, and build its debug APK through the generated Gradle Wrapper. Use `expo-dev-client@58.0.23`, selected by `npx expo install` for Expo SDK 58.1.4. Every project, Expo, and Gradle-launched Node process must run with `/opt/homebrew/opt/node@24/bin` first in `PATH`; `.nvmrc` remains `24.24.0`.

## Rationale

CNG preserves app configuration as the source of truth and avoids permanent manual native divergence. The development client enables local native development while keeping production signing, cloud build services and production release work out of scope. The independent keg-only Node 24.24.0 runtime resolves ENV-001 without changing the global runtime.

## Consequences

- `android/`, Gradle build output, local SDK paths and signing credentials are ignored.
- Re-run prebuild after native dependency/app-config changes; do not use destructive regeneration over unreviewed native changes.
- Reproducible commands are documented in `README.md` with the explicit Node 24 PATH and JDK 17 `JAVA_HOME`.
- Debug builds use the generated debug keystore only; production signing, AAB creation and deployment are forbidden by this milestone.
- The approved existing emulator was used for Day 3 smoke testing without creating a new emulator. Physical-device verification is deferred (approved) to Day 8.

## Environment incident and remediation

Installing keg-only Node 24.24.0 upgraded shared Homebrew dependencies and exposed a pre-existing global Node 25.5.0 linkage to `libsimdjson.29.dylib`. An approved targeted Homebrew upgrade repaired the global runtime to Node 26.15.1 while retaining Node 24.24.0 and old kegs. Both runtimes passed linkage checks after remediation. Homebrew developer mode was automatically enabled by linkage diagnostics; its earlier state was not recorded and it was not changed during implementation.

## Security implications

The debug APK is debuggable and declares development-client/network permissions: INTERNET, SYSTEM_ALERT_WINDOW, VIBRATE, legacy API-32-capped storage permissions, CHANGE_WIFI_MULTICAST_STATE, ACCESS_NETWORK_STATE, ACCESS_LOCAL_NETWORK, and an Android-generated non-exported dynamic-receiver permission. No banking, SMS, contacts, microphone, camera or location permission was observed. This is not production permission approval; production manifest review is required before release.

SEC-001 remains: `minimatch@10.2.6` is transitive through `@expo/fingerprint` and audits report GHSA-g3hv-75wg-m249 / CVE-2026-118764 and GHSA-c859-jr93-m5j4 / CVE-2026-140006. It is temporarily accepted for local development only and must be rechecked on Day 7 and Day 53; production requires resolution or a separate evidence-based decision.

## Verification evidence

- Node 24.24.0/npm 11.21.3/npx 11.21.3 were selected through the keg-only PATH.
- JDK 17.0.18, Android platform tools 36.0.2, build tools 37.0.0 and Android platform 37 were used.
- `npm run typecheck` passed; `npx expo install --check` reported dependencies up to date; `npx expo-doctor` passed 20/20.
- CNG generation completed and `./gradlew assembleDebug` succeeded in 6m58s.
- The actual APK reports `com.aajkitna.dev`, version code 1/name 0.0.1, min SDK 24, target SDK 36, compile SDK 37 and debuggable true.
- Existing-emulator smoke testing verified installed package metadata, Metro bundle loading/reload, welcome-screen visibility, background/foreground transition and no observed startup crash. Physical-device verification is deferred (approved) to Day 8.
