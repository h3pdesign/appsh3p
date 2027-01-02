export type AppCatalogEntry = {
  slug: string
  name: string
  category: string
  description: string
  icon: string
  status: 'public' | 'private' | 'internal'
  statusLabel: string
  version: string
  releaseDate: string
  platforms: string[]
  useCases: string[]
  overview: string
  installation: string
  changelog: string
  privacy: string
  installLabel: string
  installUrl: string
  websiteLabel?: string
  websiteUrl?: string
  githubUrl?: string
  privacySummary: string
}

/** Single source of truth for app-page CTAs, comparison content, and filters. */
export const appCatalog: AppCatalogEntry[] = [
  {
    slug: 'neon-vision-editor', name: 'Neon Vision Editor', category: 'Native text, Markdown, and code editor',
    description: 'A focused editor for real files across Apple platforms.', icon: '/icons/neon-vision-editor.png?v=20260401-2',
    status: 'public', statusLabel: 'GitHub release · App Store available', version: '2.6.2', releaseDate: '2026-12-22', platforms: ['macOS', 'iPadOS', 'iOS', 'visionOS'],
    useCases: ['coding', 'markdown', 'ai'], overview: '/apps/neon-vision-editor/overview', installation: '/apps/neon-vision-editor/installation', changelog: '/apps/neon-vision-editor/changelog', privacy: '/policies/ai-and-data',
    installLabel: 'App Store', installUrl: 'https://apps.apple.com/app/neon-vision-editor/id6758950965', websiteLabel: 'Product website', websiteUrl: 'https://h3pdesign.github.io/Neon-Vision-Editor/', githubUrl: 'https://github.com/h3pdesign/Neon-Vision-Editor/releases', privacySummary: 'Local-first editing; AI data handling is documented and user-controlled.'
  },
  {
    slug: 'gitbird', name: 'GitBird', category: 'Git notification menu bar app',
    description: 'A native macOS menu bar app for GitHub and GitLab notifications.', icon: '/icons/gitbird.png?v=20260809-1',
    status: 'public', statusLabel: 'Public release', version: '2.1.10', releaseDate: '2026-10-25', platforms: ['macOS'],
    useCases: ['git', 'notifications', 'developer'], overview: '/apps/gitbird/overview', installation: '/apps/gitbird/installation', changelog: '/apps/gitbird/changelog', privacy: '/apps/gitbird/privacy-policy',
    installLabel: 'GitHub Releases', installUrl: 'https://github.com/h3pdesign/GitBird/releases', privacySummary: 'Provider tokens are stored in Keychain and used only for configured GitHub or GitLab HTTPS hosts.'
  },
  {
    slug: 'liquid-record', name: 'Liquid Record', category: 'Field recorder and audio capture',
    description: 'An iPhone field-recorder console for WAV capture, markers, playback, and export.', icon: '/icons/liquid-record.png?v=20260914-1',
    status: 'public', statusLabel: 'App Store release', version: '1.7.0', releaseDate: '2026-12-20', platforms: ['iOS', 'iPadOS', 'watchOS'],
    useCases: ['audio', 'recording', 'workflow'], overview: '/apps/liquid-record/overview', installation: '/apps/liquid-record/installation', changelog: '/apps/liquid-record/changelog', privacy: '/apps/liquid-record/privacy-policy',
    installLabel: 'App Store', installUrl: 'https://apps.apple.com/app/liquid-record-audio-recorder/id6812232944', websiteLabel: 'Product website', websiteUrl: 'https://h3pdesign.github.io/Liquid-Record-Public/', privacySummary: 'Offline-first local recording; the App Store privacy label states that the developer does not collect data.'
  },
  {
    slug: 'metric-data', name: 'Metrics Data', category: 'AdSense and GA4 analytics workspace',
    description: 'Focused AdSense and GA4 reporting with secure, account-owned access.', icon: '/icons/metric-data.png?v=20260430-1',
    status: 'public', statusLabel: 'App Store release', version: '1.1.8', releaseDate: '2026-12-16', platforms: ['macOS', 'iPadOS', 'iOS', 'watchOS'],
    useCases: ['analytics', 'reporting'], overview: '/apps/metric-data/overview', installation: '/apps/metric-data/installation', changelog: '/apps/metric-data/changelog', privacy: '/apps/metric-data/privacy-policy',
    installLabel: 'App Store', installUrl: 'https://apps.apple.com/app/metrics-data/id6758959570', websiteLabel: 'Product website', websiteUrl: 'https://h3pdesign.github.io/Metrics-Data-Public/', privacySummary: 'Google account data is user-authorized; App Store privacy lists Data Not Collected.'
  },
  {
    slug: 'prismwake', name: 'Prismwake', category: 'App Store analytics',
    description: 'Compare downloads, sales, proceeds and subscriber activity across your App Store portfolio.', icon: '/icons/prismwake.png',
    status: 'public', statusLabel: 'App Store release', version: '1.2', releaseDate: '2026-12-30', platforms: ['macOS', 'iPadOS', 'iOS'],
    useCases: ['analytics', 'reporting', 'developer'], overview: '/apps/prismwake/overview', installation: '/apps/prismwake/installation', changelog: '/apps/prismwake/changelog', privacy: '/apps/prismwake/privacy-policy',
    installLabel: 'App Store', installUrl: 'https://apps.apple.com/app/prismwake-app-analytics/id6849141037', websiteLabel: 'Product website', websiteUrl: 'https://h3pdesign.github.io/Prismwake-Public/', privacySummary: 'On-device analysis with direct Apple requests and optional private iCloud sharing.'
  },
  {
    slug: 'broadside', name: 'Broadside', category: 'Reading and news library',
    description: 'A newspaper-style reader that sets your RSS/Atom feeds, Feedly and X timeline into a daily front page.', icon: '/icons/broadside.png?v=20261126-1',
    status: 'public', statusLabel: 'App Store · iPhone 1.5.0 / Mac 1.8.0 (US)', version: '1.8.0', releaseDate: '2026-12-21', platforms: ['macOS', 'iPadOS', 'iOS'],
    useCases: ['reading', 'research'], overview: '/apps/broadside/overview', installation: '/apps/broadside/installation', changelog: '/apps/broadside/changelog', privacy: '/apps/broadside/privacy-policy',
    installLabel: 'App Store', installUrl: 'https://apps.apple.com/app/broadside-newspaper/id6839681018', websiteLabel: 'Product website', websiteUrl: 'https://h3pdesign.github.io/Broadside-Public/', privacySummary: 'No data collected; feeds, Feedly and X are fetched directly from the device and tokens stay in the Keychain.'
  },
  {
    slug: 'release-assistant', name: 'Release Assistant', category: 'Release operations',
    description: 'Guarded release workflows with clear checks and audit-ready output.', icon: '/icons/release-assistant.png?v=20260430-1',
    status: 'internal', statusLabel: 'Internal alpha', version: '0.2.0', releaseDate: '2026-05-06', platforms: ['macOS'],
    useCases: ['release', 'automation'], overview: '/apps/release-assistant/overview', installation: '/apps/release-assistant/installation', changelog: '/apps/release-assistant/changelog', privacy: '/policies/privacy-policy',
    installLabel: 'Request access', installUrl: '/support/support-and-feedback', privacySummary: 'Internal tool; access is granted manually and documented through support.'
  },
  {
    slug: 'image-sorter', name: 'Image Sorter', category: 'Visual asset workflow',
    description: 'A deliberate queue for organizing, naming, and processing images.', icon: '/icons/image-sorter.png?v=20260914-1',
    status: 'public', statusLabel: 'App Store release', version: '1.3', releaseDate: '2026-12-16', platforms: ['macOS'],
    useCases: ['visual', 'workflow'], overview: '/apps/image-sorter/overview', installation: '/apps/image-sorter/installation', changelog: '/apps/image-sorter/changelog', privacy: '/apps/image-sorter-ai/privacy-policy',
    installLabel: 'Mac App Store', installUrl: 'https://apps.apple.com/app/image-sorter-ai/id6832581913', websiteLabel: 'Product website', websiteUrl: 'https://h3pdesign.github.io/Image-Sorter-AI-Public/', privacySummary: 'Local-first image organization with optional services documented in the privacy policy.'
  },
  {
    slug: 'vistral', name: 'Vistral', category: 'Personal data visualization',
    description: 'Private, explainable dashboards for the data you choose to explore.', icon: '/icons/vistral.png?v=20260430-1',
    status: 'public', statusLabel: 'App Store release', version: '1.4.1', releaseDate: '2026-12-23', platforms: ['iOS', 'iPadOS', 'watchOS'],
    useCases: ['analytics', 'visual', 'insights'], overview: '/apps/vistral/overview', installation: '/apps/vistral/installation', changelog: '/apps/vistral/changelog', privacy: '/policies/privacy-policy',
    installLabel: 'App Store', installUrl: 'https://apps.apple.com/app/vistral/id6759879882', websiteLabel: 'Product website', websiteUrl: 'https://h3pdesign.github.io/Vistral-Public/', privacySummary: 'No account or ad tracking; raw data stays on the device, and only lightweight settings sync through iCloud.'
  },
  {
    slug: 'history-vision', name: 'History Vision', category: 'History and timelines',
    description: 'A source-aware historical library with research tools, dense timelines, and an offline Watch companion.', icon: '/icons/history-vision.png?v=20260914-2',
    status: 'public', statusLabel: 'App Store release', version: '1.3', releaseDate: '2026-12-29', platforms: ['macOS', 'iPadOS', 'iOS', 'watchOS'],
    useCases: ['history', 'research', 'reading'], overview: '/apps/history-vision/overview', installation: '/apps/history-vision/installation', changelog: '/apps/history-vision/changelog', privacy: '/apps/history-vision/privacy-policy',
    installLabel: 'App Store', installUrl: 'https://apps.apple.com/app/history-vision/id6811299487', websiteLabel: 'Product website', websiteUrl: 'https://h3pdesign.github.io/History-Vision-Public/', privacySummary: 'No account, ads or tracking; optional lookups go to Wikimedia and open research services only when you start them.'
  },
  {
    slug: 'lingua-latina', name: 'Lingua Latina', category: 'Latin language study',
    description: 'Dictionary, morphology, grammar, and vocabulary in one native study space.', icon: '/icons/lingua-latina.png?v=20260430-1',
    status: 'public', statusLabel: 'App Store release', version: '1.10', releaseDate: '2026-12-29', platforms: ['macOS', 'iPadOS', 'iOS'],
    useCases: ['language', 'study'], overview: '/apps/lingua-latina/overview', installation: '/apps/lingua-latina/installation', changelog: '/apps/lingua-latina/changelog', privacy: '/apps/lingua-latina/privacy-policy',
    installLabel: 'App Store', installUrl: 'https://apps.apple.com/app/lingua-latina/id6767503541', websiteLabel: 'Product website', websiteUrl: 'https://h3pdesign.github.io/Lingua-Latina-Public/', privacySummary: 'App Store privacy lists Data Not Collected; optional external AI providers are user-enabled.'
  },
  {
    slug: 'morphia', name: 'Morphia', category: 'Generative art inspired by biology',
    description: 'Generative art where every canvas is a real biology simulation, with games, quizzes, and Game Center.', icon: '/icons/morphia.png?v=20261114-1',
    status: 'public', statusLabel: 'App Store release', version: '1.5.1', releaseDate: '2026-12-23', platforms: ['macOS', 'iPadOS', 'iOS', 'watchOS'],
    useCases: ['art', 'visual', 'learning'], overview: '/apps/morphia/overview', installation: '/apps/morphia/installation', changelog: '/apps/morphia/changelog', privacy: '/apps/morphia/privacy-policy',
    installLabel: 'App Store', installUrl: 'https://apps.apple.com/app/morphia-living-art/id6833573410', websiteLabel: 'Product website', websiteUrl: 'https://h3pdesign.github.io/Morphia-Public/', privacySummary: 'App Store privacy lists Data Not Collected; runs on device, with optional Game Center.'
  },
  {
    slug: 'votum', name: 'Votum', category: 'Polls, elections, and parliaments',
    description: 'Weighted poll trends for the Bundestag, all 16 Länder, and Europe, with seats, coalitions, and forecasts.', icon: '/icons/votum.png?v=20261216-1',
    status: 'public', statusLabel: 'App Store release', version: '1.2', releaseDate: '2026-12-23', platforms: ['iOS', 'iPadOS', 'watchOS', 'Web'],
    useCases: ['politics', 'data', 'insights'], overview: '/apps/votum/overview', installation: '/apps/votum/installation', changelog: '/apps/votum/changelog', privacy: '/apps/votum/privacy-policy',
    installLabel: 'App Store', installUrl: 'https://apps.apple.com/app/votum-politik-umfragen/id6847513547', websiteLabel: 'Web version', websiteUrl: 'https://h3pdesign.github.io/votum-data/app/', privacySummary: 'No Votum account is needed to browse polls. Optional law votes require iCloud and are linked to a pseudonymous identifier.'
  }
]

export const appCatalogBySlug = Object.fromEntries(appCatalog.map((app) => [app.slug, app])) as Record<string, AppCatalogEntry>
