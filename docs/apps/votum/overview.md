---
head:
  - - meta
    - property: og:image
      content: https://apps-h3p.com/icons/votum.png?v=20261216-1
  - - meta
    - name: twitter:image
      content: https://apps-h3p.com/icons/votum.png?v=20261216-1
---

# Votum

<div class="overview-status-pill overview-status-beta">Status: TestFlight beta · In App Review</div>

<p class="overview-last-updated">Last updated: <span data-date="2026-12-16">December 16, 2026</span></p>

## Application Purpose

Votum (listed on the App Store as **Votum – Politik & Umfragen**) shows the political mood in Germany and Europe at a glance. It combines the voting-intention polls of all major institutes into one weighted trend for the Bundestag, all 16 state parliaments, and the European Parliament, then shows what the numbers mean for seats, coalitions, and governments. Every single poll stays visible with its institute, date, sample size, and source.

Primary user outcomes:

- see the current weighted poll trend for the Bundestag, every Landtag, the European Parliament, and countries across Europe
- understand seats, possible coalitions, and whether the current government would still have a majority
- read an election forecast with ranges, based on 2,000 simulations, before every scheduled election
- follow laws in the Bundestag and the Landtag of Saxony-Anhalt and cast an optional opinion vote using iCloud; votes are linked to a pseudonymous identifier
- get notified about new polls and upcoming elections, and keep the trend on the Home Screen and Apple Watch

<div class="overview-platform-badges overview-reveal" aria-label="supported platforms">
  <span>iOS</span>
  <span>iPadOS</span>
  <span>watchOS</span>
  <span>Web</span>
</div>

<div class="overview-mini-stats overview-reveal" aria-label="app stats">
  <div><span>current version</span><strong>1.0.0</strong></div>
  <div><span>minimum OS</span><strong>iOS 26</strong></div>
  <div><span>distribution</span><strong>TestFlight · App Review</strong></div>
</div>

<div class="overview-hero overview-reveal">
  <div class="overview-hero-copy">
    <p>All polls for the Bundestag, 16 Länder, and Europe as one weighted trend, with seats, coalitions, a forecast, and every source in the open. No account, no ads, no tracking.</p>
    <p><a href="https://testflight.apple.com/join/w4UdHdXF" target="_blank" rel="noreferrer">Join the public beta on TestFlight ↗</a></p>
    <p><a href="https://h3pdesign.github.io/votum-data/app/" target="_blank" rel="noreferrer">Open the web version in your browser ↗</a></p>
  </div>
  <div class="overview-hero-media">
    <img src="/icons/votum.png?v=20261216-1" alt="Votum icon" class="overview-app-icon" />
    <div class="overview-shot-frame">
      <img src="/media/votum/votum-1.0-trend.jpg" alt="Votum on iPhone with the weighted poll trend for the Bundestag" class="overview-app-shot overview-app-shot-device" loading="lazy" decoding="async" />
    </div>
  </div>
</div>

## Quick Links

- [TestFlight public beta](https://testflight.apple.com/join/w4UdHdXF)
- [Web version](https://h3pdesign.github.io/votum-data/app/)
- [Product website](https://h3pdesign.github.io/votum-data/)
- [Components Overview](/apps/votum/components-overview)
- [Installation](/apps/votum/installation)
- [Features](/apps/votum/features)
- [Gallery](/apps/votum/gallery)
- [Privacy Policy](/apps/votum/privacy-policy)
- [Web version privacy policy (German)](https://h3pdesign.github.io/votum-data/datenschutz.html)
- [Support and Feedback](/support/support-and-feedback)

## What Votum Covers

- **Germany:** the Bundestag and all 16 state parliaments, each with its own trend, seat distribution, coalitions, poll history, and next election date. A Germany map colours each state by its leading party or governing majority.
- **Europe:** the European Parliament with all political groups and their national member parties, a map with the 2024 European election results in all 27 member states, and poll trends for countries across Europe.
- **Laws:** current legislative procedures from the Bundestag/Bundesrat (DIP) and the Landtag of Saxony-Anhalt (PADOKA), with status, documents, and optional voting via iCloud.
- **Parties:** short profiles with political placement, poll history, results in every parliament where the party stands, and its European Parliament group.

## How the Numbers Are Made

- **Weighted trend:** the newest poll of each institute, weighted by age and sample size. Each party is averaged only over the polls that list it; "Others" is the remainder to 100.
- **Seats:** Sainte-Laguë with the electoral threshold, drawn as a hemicycle.
- **Coalitions:** every arithmetically possible coalition with a majority check, plus whether the current government would still have one.
- **Forecast:** before each election, institutes are weighted by their past accuracy, ranges come from the typical error of recent polls (90 % interval) and widen the further away the election is, and 2,000 simulations apply the threshold and Sainte-Laguë. It is a forecast, not a result.
- **Analyses:** momentum over 28 days with a significance test, net shifts between parties over 90 days, house effects of every institute, spread between institutes, consensus score, and accuracy against official results.

The methods are documented in the app under More › Methodik and are identical in the app and the web version.

## Web Version

The [web version](https://h3pdesign.github.io/votum-data/app/) runs in any browser with the same data and the same calculations as the app: trends, seats, and coalitions for 18 parliaments in Germany, poll trends from countries across Europe with a Europe map, three years of history, house effects, and party pages. It needs no installation and no account. Law votes in the browser use Sign in with Apple through CloudKit JS and show totals only.

## Pricing

Votum is free. Every poll, map, forecast, analysis, widget, and the Apple Watch app are free, without ads or a subscription.

Four optional in-app purchases are available under More:

- **Theme Pack** (one-time, non-consumable): permanently unlocks all premium colour themes.
- **Sponsor: Coffee**, **Sponsor: Lunch**, and **Sponsor: Patron** (consumable tips): support development and unlock no features.

Purchases are handled by Apple; the local price is shown in the app.

## Platform Availability

- iOS 26 or later (iPhone, including the foldable iPhone in both states)
- iPadOS 26 or later, with two or three card columns on larger screens
- watchOS 26 or later (Apple Watch app included)
- any modern browser for the web version

Votum is available in German, English, French, Spanish, and Danish. Version 1.0 is currently in App Review; until release, the public beta is open on [TestFlight](https://testflight.apple.com/join/w4UdHdXF).

Votum is independent. It is not affiliated with any party, government, or polling institute.

## Related Pages

- [Components Overview](/apps/votum/components-overview)
- [Installation](/apps/votum/installation)
- [Features](/apps/votum/features)
- [Gallery](/apps/votum/gallery)
- [Changelog](/apps/votum/changelog)
- [Known Issues](/apps/votum/known-issues)
- [FAQ](/apps/votum/faq)
- [Privacy Policy](/apps/votum/privacy-policy)
