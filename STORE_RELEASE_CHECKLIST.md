# Store Release Checklist

## App Review Notes

Rhyme Music Academy is a native Capacitor app for music-class discovery and follow-up. The app is not a simple web wrapper: it includes bundled offline content, local font and image assets, native status bar and splash behavior, OS share sheet integration, haptic feedback, persistent favorites, local consultation reminders, and a Web Audio-ready lesson-sample area for bundled audio assets.

No account, login, remote push, ads, user tracking, or payment is included in this build.

## iOS

| Item | Value |
| --- | --- |
| Bundle ID | `com.limemusic.academy` |
| Version | `1.0` |
| Background audio | Not enabled |
| Local notifications | Used for on-device consultation reminders |
| Remote push | Not used |
| App Privacy | No tracking. No account data. Local notification permission only. |
| Review focus | Offline content, music-oriented audio area, favorites, share sheet, haptics, local reminders |

## Android

| Item | Value |
| --- | --- |
| Application ID | `com.limemusic.academy` |
| Version code/name | `1` / `1.0` |
| Permissions | `INTERNET`, `POST_NOTIFICATIONS` |
| Exact alarms | Not used |
| Remote push | Not used |
| Data safety | No account data. Local notification permission only. |
| Review focus | Offline content, music-oriented audio area, favorites, share sheet, haptics, local reminders |

## Native Changes That Require Store Resubmission

- Capacitor plugin additions or removals
- Permission changes
- App icon, splash, bundle ID, app name, version code/name
- Android Manifest, iOS Info.plist, AppDelegate, Gradle, Xcode project changes

## OTA-Safe Changes

- Files under `www/`
- Academy and instrument copy
- CSS and layout refinements
- Bundled web images and audio assets
- JavaScript behavior that uses already-installed native plugins
