# ZenPath 14.0 test raporu

- JavaScript syntax (`node --check`): PASS
- Duplicate HTML IDs: 0
- Level uniqueness sample (`node tools/verify-levels.js 1 500`): PASS, 10 sampled levels
- Full 5,000-level uniqueness: NOT RUN
- ZIP integrity: checked after packaging
- Android APK build: NOT RUN (Gradle/Gradle wrapper unavailable)
- Physical-device UI/touch/audio/haptic test: NOT RUN

Bu rapor yalnızca yukarıdaki gerçek kontrolleri kapsar. Örneklem testi 5.000 seviyenin tamamı için kanıt değildir.
