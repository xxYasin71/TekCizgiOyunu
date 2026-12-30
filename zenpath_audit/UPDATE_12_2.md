# ZenPath 12.2 — step counter and theme-aware obstacle materials

## Implemented
- Added a live remaining-step counter under the level progress bar. It starts at `solution.length - 1` after the start tile, decreases as each new tile is entered, updates on legal backtracking and saved-path restoration, and reaches zero on completion. It highlights the final few steps.
- Reworked ice tiles into faceted frozen-glass tiles whose tint, rim and glow are derived from the selected board theme.
- Reworked wall barriers to use the selected theme's accent with a contrasting inset highlight.
- Special numbered, forced-turn, arrow, exact-step, bomb and colored-door markers now use theme-derived inset plates and theme contrast colors rather than a collection of unrelated fixed tile treatments.
- Warmed and refined the home screen, buttons, modal surfaces and shop cards while retaining the existing WebView app structure and controls.
- Android version bumped to 12.2 / versionCode 19.

## Validation
- Embedded JavaScript `node --check`: passed.
- Duplicate HTML ID scan: none.
- `node tools/verify-levels.js 1 50`: passed (the verifier reports 100 unique-solution checks for the selected sample range).
- ZIP integrity: checked after packaging.

## Still not complete / not verified
- This is a visual and interaction update, not a complete replacement of every screen's layout. Several existing screens still use their previous structures.
- No additional obstacle mechanic family has been introduced. Existing mechanics have been restyled; solver/generator integration for genuinely new mechanics remains outstanding.
- Theme-specific materials are now applied to the main obstacle families, but there is not yet a unique hand-authored texture asset for every obstacle in every theme.
- Full economy simulation, complete 5,000-level proof, Android Gradle build and physical-device testing have not been completed.
