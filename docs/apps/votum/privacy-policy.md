# Privacy Policy for Votum

_Last updated: December 16, 2026_

Votum – Politik & Umfragen is a polling and election app for iPhone. You can browse polls without a Votum account. The app does not include ads, tracking, or developer telemetry. Optional opinion votes require iCloud and are linked to a pseudonymous, app-specific identifier.

The [main Votum privacy policy (German)](https://h3pdesign.github.io/votum-data/datenschutz.html) covers both the app and the web version.

## Data Stored Locally

The app stores poll data, your followed parliaments, notification settings, the selected theme, appearance and app icon locally on the device. Widgets read a small summary of the current trend from the device. This data is not transmitted to developer-controlled servers.

## Opinion Votes ("Deine Meinung")

On each legislative procedure (Inland › Gesetzgebung Bundestag or Gesetzgebung Sachsen-Anhalt › a procedure › card "Deine Meinung") you can optionally vote "Dafür", "Dagegen" or "Enthaltung". Voting requires an iCloud account.

- Your vote is saved in the app's public CloudKit database at Apple (container iCloud.com.h3p.VotumApp). The record contains the procedure, your choice and the parliament. CloudKit adds an app-specific creator reference and timestamps.
- So that each person can vote only once per procedure, the record name is a one-way hash derived from the app-specific iCloud identifier and the legislative procedure. Votum does not receive your name or email address from iCloud sign-in. The vote is pseudonymous, not anonymous.
- Votum displays aggregate totals for each legislative procedure rather than individual votes. An authorized automated tally service processes individual votes to calculate those totals. The published counts do not include voter identifiers.
- Votes are not used for tracking or advertising and are not shared with third parties. Apple's privacy policy applies to iCloud.
- Your own vote is also remembered on the device so it can be shown right away. To withdraw it, use “Stimme zurücknehmen” (Withdraw vote) where the control is available, or contact Support and Feedback for help. Updated totals are published separately and may take until a later tally run to appear.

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

## Voting Data Classification

Optional votes can reveal political opinions, which are sensitive information. Votum uses this information for voting and tallying, not for tracking. The vote record is linked to an app-specific iCloud identifier.

## Contact

For privacy requests, use [Support and Feedback](/support/support-and-feedback).
