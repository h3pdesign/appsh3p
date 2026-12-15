# Privacy Policy for Votum

_Last updated: December 15, 2026_

Votum – Politik & Umfragen is a polling and election app for iPhone. The app does not require an account and does not include ads, tracking, or developer telemetry. The only data the app stores outside your device is an optional opinion vote on a legislative procedure, stored with a pseudonymous iCloud identifier (see "Opinion Votes").

## Data Stored Locally

The app stores poll data, your followed parliaments, notification settings, the selected theme, appearance and app icon locally on the device. Widgets read a small summary of the current trend from the device. This data is not transmitted to developer-controlled servers.

## Opinion Votes ("Deine Meinung")

On each legislative procedure (Inland › Gesetzgebung Bundestag or Gesetzgebung Sachsen-Anhalt › a procedure › card "Deine Meinung") you can optionally vote "Dafür", "Dagegen" or "Enthaltung". Voting requires an iCloud account.

- Your vote is saved in the app's CloudKit database at Apple (container iCloud.com.h3p.VotumApp). The record contains the procedure, your choice and the parliament. Because it states your opinion on a law, it can reveal a political opinion, which is sensitive information.
- The record is linked to the pseudonymous iCloud user identifier that Apple provides for this app only (CloudKit stores it as the record's creator, and the record name is a one-way hash of it). This lets each person vote only once per procedure and change or withdraw their own vote. The identifier contains no name, e-mail address or other contact data, and Votum does not receive your name or e-mail address.
- Individual votes can be read only by the person who cast them. Other users, the app and the website only read totals per procedure. To compute these totals, an automated job of the developer reads all votes with a CloudKit server key every 15 minutes and publishes only the counts (Dafür, Dagegen, Enthaltung) per procedure, without any reference to voters. The developer does not look at or evaluate individual votes.
- Votes are not used for tracking or advertising and are not shared with third parties. Apple's privacy policy applies to iCloud.
- You can withdraw your vote at any time with "Stimme zurücknehmen" on the same card; this deletes the record. Your own vote is also remembered on the device so the result is shown right away. For other privacy requests, contact us via Support and Feedback.

## Poll Data Downloads

To show current polls the app downloads public data files:

- German polls from DAWUM (api.dawum.de), licensed under the Open Database License (ODbL).
- International polls, election results, governing parties and legislative procedures from the open Votum feed on GitHub Pages (h3pdesign.github.io/votum-data), operated by GitHub. The legislative data originates from the German Bundestag/Bundesrat (DIP) and the Landtag of Saxony-Anhalt (PADOKA).

These requests contain no personal data apart from the standard technical data of an internet connection, such as your IP address. The privacy policies of DAWUM and GitHub apply to these requests. When you open a source link, it opens in your browser and that website's privacy policy applies.

## Notifications

Notifications about new polls and upcoming elections are created locally on the device. No push service of the developer is used.

## Purchases

Themes and sponsor support are processed by Apple through the App Store. The developer does not receive your payment details. The app checks your purchase status with StoreKit on the device.

## No Ads or Tracking

The app does not use tracking technologies and does not share data with third parties for advertising or tracking. There is no developer analytics and no background behavioral measurement.

## App Store Privacy Details

- Data collected: Sensitive Info (the optional opinion vote on a law), used for App Functionality.
- This data is linked to the user's identity through the pseudonymous iCloud identifier.
- No data is used for tracking.

## Contact

For privacy requests, use [Support and Feedback](/support/support-and-feedback).
