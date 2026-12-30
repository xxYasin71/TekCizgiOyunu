# ZenPath v14.5.1 — Lucky Chest Opening & Transition

- Preserved the v14.5 bespoke Lucky Chest illustration and its rarity materials.
- Split the illustrated lid details into a separate SVG group; the lid now lifts and rotates during the opening sequence while the body latch remains in place.
- Added a brief inner-light reveal and chest-room entrance motion.
- Disabled the continuously rotating decorative rings while the chest room is active to reduce transition rendering work.
- Reduced the burst particle count from 64 to 30 and simplified each particle shadow.
- Removed the duplicate reward-reveal burst; one burst now plays during the chest opening.
- Delayed reward presentation to allow the lid/light animation to finish.
- Kept chest rarity odds, tap counts, reward pools, inventory grants, and save logic unchanged.

## Validation
- Inline JavaScript syntax: PASS (`node --check`).
- HTML parser: PASS.
- Level uniqueness sample: PASS for 50 distributed levels (`node tools/verify-levels.js 1 100`).
- Full 5,000-level validation exceeded the available execution window; not reported as passed.
- Android/Gradle build and on-device frame-rate test were not run in this environment.
