# ZenPath v12.1 — change and test report

Date: 2026-12-30

## Implemented in this update
- Expanded the shop into three working categories: line cosmetics, themes, and hint packs.
- Added two line styles (Coral and Sunset), five purchasable themes, and two hint bundles.
- Added owned/apply state for line styles and themes. Theme selection is persisted and applied to the board when a level loads.
- Increased prices for line cosmetics and added theme prices to create meaningful coin sinks.
- Reduced ordinary level coin rewards, daily login coin gifts, daily quest rewards, and weekly quest reward. Increased skip cost to 400 coins and direct hint refill cost to 80 coins.
- Reworked ice tiles into a layered crystalline visual with glow and border; strengthened wall visibility and non-classic line glow.
- Bumped Android version to 12.1 / versionCode 18.

## Validation performed
- `node --check` on the embedded JavaScript: passed.
- Duplicate HTML ID scan: none found.
- Shop category presence check: passed for all three categories.
- `node tools/verify-levels.js 1 250`: passed 20 sampled levels (1, 251, ... 4751), each with unique-solution proof. This is a sample only, not all 5,000 levels.
- ZIP integrity check: passed after packaging.

## Still not implemented / not verified
- No additional obstacle *mechanic family* was added in this update. The source already contains ice, lock/key, portal, directional arrow, ordered-number, forced-turn, darkness, bomb, exact-step, and colored-door mechanics. This update changes the ice and wall visual treatment only. New mechanics and their solver/tutorial integration remain outstanding.
- This is not a complete redesign of every game screen. The shop is expanded, but the full requested app-wide UI redesign remains outstanding.
- Full economy simulation (long-run farming, purchase affordability, and player cohorts) was not run; the coin changes are an initial rebalance.
- APK build and real-device interaction were not verified in this environment. This archive is source code for testing, not an APK.
- Full 5,000-level unique-solution verification was not completed.

## v12.2 follow-up
- Live remaining-step meter added; updates with path progression and backtracking.
- Ice, wall, and special-tile marker materials now derive from active theme colors.
- Warm UI polish applied to home, modal, button, and shop surfaces.
- See UPDATE_12_2.md for exact scope and remaining limitations.
