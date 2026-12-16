# Votum Components Overview

## App Shell

- SwiftUI app with five tabs: Feed, Insights, Inland, Ausland, and Mehr
- adaptive card columns for iPhone, iPad, landscape, and the foldable iPhone
- themes, alternate app icons, and in-app language selection

## Data

- German polls from DAWUM (ODbL), loaded directly from api.dawum.de, with a bundled seed for the first start
- the open Votum feed on GitHub Pages ([votum-data](https://github.com/h3pdesign/votum-data)): international polls, election dates, governing parties, party facts, and legislative procedures, refreshed by GitHub Actions
- bundled resources for maps (Natural Earth), European election results 2024, and party profiles (Chapel Hill Expert Survey 2024)
- SwiftData cache so the last loaded data stays available offline

## Calculation Core

- trend engine: newest poll per institute, weighted by age and sample size
- seat calculator: Sainte-Laguë with electoral threshold
- coalition calculator with majority check
- election forecast: accuracy-weighted institutes, compositional errors, horizon factor, 2,000 seeded simulations
- analyzers for momentum, net shifts, house effects, spread, consensus, and accuracy

## Laws and Opinion Votes

- legislative procedures from DIP (Bundestag/Bundesrat) and PADOKA (Landtag Saxony-Anhalt)
- optional votes in the app's public CloudKit database; each vote is readable only by its creator, and totals are published by a separate aggregator

## System Integration

- WidgetKit widgets "Wahltrend" and "Nächste Wahl" with a shared snapshot
- watchOS app fed from the iPhone
- local notifications and background refresh
- StoreKit 2 for the Theme Pack and sponsor tips, with restore support

## Web Version

- vanilla JavaScript web app in [votum-data/docs/app](https://github.com/h3pdesign/votum-data/tree/main/docs/app), no build step, same rules as the app
- CloudKit JS with Sign in with Apple for law votes
