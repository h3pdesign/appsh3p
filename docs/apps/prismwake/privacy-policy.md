# Prismwake privacy policy

Effective January 2, 2027

Prismwake is an App Store analytics app by H3P. You can explore fictional data without connecting an account. H3P does not operate a server to receive your reports or private key. Prismwake has no advertising SDKs, cross-app tracking or developer analytics service.

## What stays on your device

When you connect, Prismwake uses the issuer ID, key ID, vendor number and private key you select to request your reports directly from Apple. The app signs authorization tokens locally. The saved private key is stored in this device’s Keychain. Prismwake sends the signed token to App Store Connect and keeps the private key on the device. Your original key file remains wherever you saved it.

Prismwake stores account settings, report snapshots, cached results, app selections, custom icons and experiments locally. Reports can include financial amounts, storefronts, devices and subscription events. To compare subscription activity over time, Prismwake hashes subscriber identifiers together with the account scope and app identifier before caching the event history. Treat this information as confidential.

From version 1.3, timeline notes you add are also stored in the app on your device. They are not part of the iCloud snapshot, shared snapshots or CSV exports. Device backups you make may include them.

## Network requests and optional features

- **Apple** receives requests for app records, analytics, sales and subscriptions. Public chart and icon requests may include app identifiers, categories and storefronts. Apple handles purchases and restoration through StoreKit. Prismwake receives product and entitlement information to enable Plus.
- **Currency conversion** requests reference rates for date ranges from [Frankfurter](https://frankfurter.dev/). These requests exclude your Apple credentials, app names, sales amounts and subscriber records. Network providers can receive ordinary connection information such as your IP address.
- **iCloud**, where available and enabled, stores the portfolio snapshot in your private CloudKit database. It may include financial metrics and estimated recurring revenue. The app excludes your private key, detailed subscriber ledger and experiment journal from this snapshot. Device backups are controlled by your system settings.
- **Widgets and notifications**, if enabled, may display portfolio summaries on your device. Consider who can see your screen.
- **CSV export**, from version 1.3, creates a file with the figures you selected and passes it only to the place or app you choose.
- **Sharing** sends the snapshot to the destination you choose. Anyone with a copy may see commercially sensitive information. The recipient’s storage and retention practices apply.

Apple’s services are subject to [Apple’s privacy policy](https://www.apple.com/legal/privacy/). Website visits are covered by the [H3P website privacy policy](/policies/privacy-policy).

## Retention and deletion

Prismwake keeps the current snapshot until it is replaced or erased. Cached reports and preferences may remain across syncs. In **Settings → Sync** on iPhone or iPad, or **Sync** on Mac, turn off automatic refresh and use **Remove saved key** to disconnect, or **Erase local data and linked key** to clear local reports, experiments, timeline notes and linked credentials. A local erase does not delete the original key file, revoke the key at Apple, cancel subscriptions or remove previously shared files. Revoke a key in App Store Connect if it is no longer needed or may have been exposed.

To remove a private cloud snapshot, disable publishing and following on your devices and use **Delete private cloud copy** in Sync where available. Copies on other devices, backups, Apple’s own records and exported files are managed separately.

## Questions or requests

Use [H3P support](/support/support-and-feedback) to ask about access, correction or deletion. Public issues are visible to everyone. Request a private contact route before sharing personal information. Never attach credentials, private reports or subscriber information. If you contact support, the information you choose to provide is used to respond to your request and is subject to the communication provider’s retention settings.
