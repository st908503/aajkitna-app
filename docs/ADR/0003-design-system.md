# ADR-0003: Native Design System Foundation

- Decision ID: ADR-0003
- Status: Accepted for Day 4 foundation
- Review date: Day 46 localisation and Day 57 accessibility/performance milestones

## Context

AajKitna requires an accessible, responsive Android UI foundation with light and dark system appearance, Hindi-capable system typography, and reusable controls. Day 4 must not introduce application navigation, a component-library dependency, data persistence, financial behaviour, or a product dashboard.

## Options considered

1. Adopt a third-party React Native UI library.
2. Keep screen-local styles and duplicate controls as screens are built.
3. Build a small typed native component and token layer using React Native primitives, Expo System UI, and safe-area support.

## Decision

Use option 3. Add Expo SDK 58-compatible `react-native-safe-area-context@~5.11.1` and `expo-system-ui@~58.0.7`; implement typed tokens, a system-appearance hook, and five native reusable UI components. Configure `userInterfaceStyle: "automatic"`. Preserve system fonts and do not add remote fonts or visual UI frameworks.

## Rationale

The native layer meets the immediate safe-area, scaling, system-appearance, accessibility, and lightweight dependency requirements. Expo documents the selected safe-area package for native inset handling and requires Expo System UI for Android development builds to honour automatic appearance.

## Consequences

- New feature screens should use the established theme and components unless a documented exception is accepted.
- Android native generation and a debug rebuild are required because the dependencies/configuration affect native projects.
- The design-system showcase is temporary. It has no ledger state and must be replaced only by an approved later milestone.
- `android/` remains generated and ignored under the approved CNG strategy.

## Security implications

The two direct additions declare MIT licenses and do not request dangerous Android permissions, collect telemetry, or handle financial data. Reinspect the generated manifest after the rebuild. SEC-001, LIC-001, AND-001, and AND-002 remain open and unchanged.

## Verification evidence

At implementation start, Expo SDK 58.1.4 resolved the approved packages at `react-native-safe-area-context@5.11.1` and `expo-system-ui@58.0.7`. Their npm metadata declares MIT licensing. Type checking, CNG/build, manifest/APK comparison, system light/dark emulator checks, audits, and accessibility evidence are recorded in the Day 4 handoff after execution.
