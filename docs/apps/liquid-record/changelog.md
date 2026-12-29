# Liquid Record Changelog

## 1.7.0 (App Store, December 20, 2026)

- Splits long recordings into parts without a gap, by length or file size, and keeps recording after you leave the app.
- Pre-roll keeps the 3, 5 or 10 seconds before you press Record. (Full Access, off by default)
- Remembers the gain of each microphone, and a Lock Screen widget plays your last take.
- Copies transcripts from the share sheet and shares summaries as images.
- Recovers recordings cut off by a closed app or an empty battery at the next launch.

[View on the App Store](https://apps.apple.com/app/liquid-record-audio-recorder/id6812232944)

## 1.6.1 (App Store, December 13, 2026)

- Cleans up temporary exports, so shared copies no longer take up storage. File names keep accents and non-Latin characters.

## 1.6.0 (App Store, December 8, 2026)

- Voice cleanup reduces fan noise, rumble and mains hum on finished recordings and leaves the original untouched.

## 1.5.1 (App Store, December 3, 2026)

- Add timeline markers while reviewing an existing recording, directly at the playhead.

[View on the App Store](https://apps.apple.com/app/liquid-record-audio-recorder/id6812232944)

## 1.3.0 - 2026-11-21 (App Store)

- Search in Projects now finds words in transcripts, Apple Intelligence summaries, marker labels, and notes, and shows each match's location.
- Find Speech sets trim points to where audio begins and ends, skipping silence before and after. (Full Access)
- Export captions as SubRip (.srt) or WebVTT (.vtt) from a transcribed take. (Full Access)
- Siri and Shortcuts can play the latest recording or a selected take. On iOS 18 and later, recordings also appear in Spotlight by title.
- Suggested Chapters uses on-device Apple Intelligence to propose chapter starts and titles from a timed transcript; add them as markers without changing existing markers. (Full Access; requires Apple Intelligence)

## 1.2.1 - 2026-11-13 (App Store)

- Control Center and the Action button: Record now opens Liquid Record and starts recording right away. The Live Activity on the Lock Screen and in the Dynamic Island shows the take and stops it. In 1.2.0 the button did nothing.
- Settings › Console now shows the app version and build.

## 1.1.1 (build 74) - 2026-10-27 (App Store)

- Requests 48 kHz for the built-in microphone and other non-USB inputs in device-native recording mode; USB interfaces retain their own rate.
- Shows the app version and build under Support and uses the built-in microphone's display name in Information and Projects.
- Reduces full-console redraws during recording and playback for smoother iPad and iPhone Duo performance.
- Limits the Full Access launch offer to at most once per day and tightens iPad landscape control spacing.
- Adds no new capabilities, entitlements, or privacy changes.

## 1.0.4 - 2026-10-26 (App Store)

- Added upright unfolded iPhone Duo side-panel support, with playhead notes and marker renaming.
- Made transcription easier to start and find; summaries follow the transcript language and long transcripts are handled more reliably.
- Added readable take names, improved status-card behavior at larger text sizes, and App Store offer-code redemption.

## October project release: 1.1.0 (build 71)

Version 1.1.0 was a project milestone; the public App Store release is 1.1.1 (build 74), documented above.

- Reduced unnecessary status-card and side-panel redraws during recording and playback.
- Improved audio input handling, microphone naming, take-duration visibility, and support version/build information.
- Refined the iPad landscape layout and the daily cadence of the startup offer.
- Continued reliability and release-preparation work across recording, playback, and transcription.

## 1.0.3 - 2026-10-24

### App Store Release

- Added full-screen iPhone Duo support in folded and unfolded layouts.
- Added an unfolded side panel for markers, notes, the full waveform, recent takes, levels, loudness, and the episode plan.
- Expanded landscape layouts on iPad and the unfolded iPhone Duo.

## 1.0.2 - October 2026

- Added background recording, additional color themes, transport and headphone controls, remaining-time estimates, session splitting, LUFS/true-peak readings, and resizable iPad layouts.

## 1.0.1 - 2026-08-09

### Documentation and Requirements

- Current docs added to the H3P apps site from the authoritative component-based requirements.
- Version synchronized from the local Xcode project and `project.yml`.
- Public docs now cover console scope, audio behavior, file storage, privacy, accessibility, and validation expectations.

## Current App Scope

- iPhone field-recorder console.
- Local WAV recording with AVAudioEngine.
- SwiftData recording metadata.
- Markers, timed notes, playback, scrubbing, library management, and export.
- Offline-first operation with no account requirement.

## Related Pages

- [Overview](/apps/liquid-record/overview)
- [Installation](/apps/liquid-record/installation)
- [Features](/apps/liquid-record/features)
- [Known Issues](/apps/liquid-record/known-issues)
- [FAQ](/apps/liquid-record/faq)
