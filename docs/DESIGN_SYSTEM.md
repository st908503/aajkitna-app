# AajKitna Design System Foundation

## Status

Day 4 establishes a temporary, native React Native foundation for the future product UI. It is not a financial dashboard, a navigation system, or a final visual design. The screen deliberately contains synthetic preview content only.

## Themes

The app follows the Android system appearance through React Native `useColorScheme`; an unavailable preference falls back to light. `app.json` uses `userInterfaceStyle: "automatic"` and Expo System UI is installed so Android development builds receive appearance changes.

| Token | Light | Dark |
|---|---|---|
| background | #F5F7F4 | #101814 |
| surface | #FFFFFF | #17241D |
| surfaceAlt | #EBF2EE | #22322A |
| textPrimary | #10251E | #F1F6F2 |
| textSecondary | #495C53 | #BCCAC1 |
| primary | #0E5D47 | #7DE0AE |
| onPrimary | #FFFFFF | #0C2C1D |
| border | #C9D6CF | #3B4C42 |
| controlBorder | #74867C | #83988B |
| success | #117344 | #88DFA5 |
| warning | #855300 | #F6CD80 |
| error | #A12C3E | #FFABB6 |
| info | #235A91 | #9CCEFF |

Use `border` for decoration only. It is not sufficiently contrasting to be the sole focus or error signal. Inputs use `controlBorder`, visible focus treatment, and explicit helper/error text.

## Type, spacing, and controls

- System fonts are retained so Android supplies Hindi glyph support and user font scaling. Monetary text uses tabular numerals.
- Type variants are amount 36/44/700, title 28/36/700, heading 22/28/600, cardTitle 18/26/600, body 16/24/400, label 14/20/500, and caption 12/18/400.
- Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48. Radius scale: 8, 12, 16, 24.
- Screens use 16–24 point horizontal padding; cards use 16 points. Interactive controls have a minimum 48-point height.

## Component contracts

- `AppText`: semantic type variant and optional tabular numeric rendering.
- `AppButton`: `primary`, `secondary`, or `text`; disabled/loading interactions are blocked. The label remains in flow while a centred overlay spinner is shown, preventing layout shift.
- `AppCard`: themed, padded surface.
- `AppInput`: controlled native input with required visible label, optional helper/error text, focus/disabled styles, accessibility label/hint, and caller-selected keyboard configuration.
- `Screen`: native safe-area-aware layout with a keyboard-tap-safe scrolling option.

No component stores finance records, performs calculations, persists data, sends telemetry, or accesses a network service.

## Accessibility baseline

Measured WCAG relative contrast results for regular text include: light primary/background 14.93:1, light secondary/background 6.63:1, light on-primary/primary 7.85:1; dark primary/background 16.52:1, dark secondary/background 10.63:1, dark on-primary/primary 9.43:1. `controlBorder` is 3.86:1 light and 5.23:1 dark against `surface`, meeting the 3:1 non-text boundary target. Visual checks and TalkBack evidence are recorded in the Day 4 handoff.
