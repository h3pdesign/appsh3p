# Star Tally Privacy Policy

Star Tally is a Mac menu bar app that shows the stars, forks, traffic and release downloads of GitHub repositories you choose. This policy covers the Mac App Store version.

Star Tally is an independent app and is not affiliated with or endorsed by GitHub.

## Data Collection

The developer collects no data. Star Tally has no analytics, tracking, advertising or user accounts.

## Requests to GitHub

- Star Tally contacts GitHub's API directly from your Mac to load the repositories you choose. GitHub receives the repository names, your IP address, the app's name and, if you added one, your GitHub token.
- "Open on GitHub" opens the page in your browser.
- GitHub handles these requests under its own [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
- A token is optional for public repositories. GitHub requires one for traffic data.

## Local Data

- Your GitHub token is stored in the macOS Keychain.
- Repository names, favorites and preferences are stored locally on your Mac.
- Daily figures are saved on your Mac so the app can show a longer history than GitHub keeps: stars, release downloads and, with a suitable token, views and clones.
- Nothing is synced through iCloud.

## Removing Data

- **Token:** choose Settings → GitHub Token → Clear Token. Do this before you delete the app, because deleting the app does not remove the Keychain entry. You can also revoke the token on GitHub.
- **Saved history:** choose Settings → Saved History → Delete Saved History. Star Tally then starts a new history from the current figures.
- **Everything else:** quit Star Tally and delete the folder `~/Library/Containers/com.h3p.StarTally`.

## Contact

Use the [support page](https://apps-h3p.com/support/support-and-feedback) for questions.
