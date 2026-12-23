import type { BlogPost } from "../blog";

// "App Launch, Adoption & Growth" cluster from the keyword workbook: mobile app growth strategy,
// growth hacking for mobile apps, managing application growth. Store facts checked December 2026:
// Apple custom product pages (up to 70, with keywords, since October 2025), the review prompt
// cap (three times in 365 days), Android 13+ notification permission. No invented benchmarks.
export const appGrowthStrategy: BlogPost = {
  slug: "app-growth-strategy",
  title: "Mobile app growth strategy: how to get users and keep them after launch",
  seoTitle: "Mobile App Growth Strategy: Get and Keep Users",
  excerpt:
    "A practical mobile app growth strategy for the first year: store listings that convert, the retention numbers to watch, notifications, reviews and referrals, without growth-hacking gimmicks.",
  metaDescription:
    "A first-year mobile app growth strategy: store listings that convert, retention numbers to watch, notifications, reviews and referrals.",
  category: "Launch & growth",
  date: "2026-12-23",
  readTime: "10 min read",
  image: "/blog/app-growth-strategy.svg",
  imageAlt: "Illustration of a phone with a rising growth chart, a star rating and a notification bell",
  keywords: [
    "mobile app growth strategy",
    "growth hacking for mobile apps",
    "mobile app growth hacking",
    "managing application growth",
    "growth hacks for apps",
    "how to get users for an app",
    "app store optimization",
  ],
  summary:
    "Mobile app growth comes from three things done in order: keep the users you already have, turn more store visitors into installs, then add channels that bring new people in. Measure retention after day 1, 7 and 30 before spending on acquisition, because paid installs into an app that does not keep people only make the leak bigger.",
  cta: {
    title: "Planning a launch? Price the first release",
    body: "Describe your app and the free AI estimator lists the features, timeline and price, including the analytics and notifications growth depends on.",
    href: "/app-cost-estimator",
    label: "Estimate my app",
  },
  takeaways: [
    "Fix retention before buying installs: growth into a leaking app costs more every month.",
    "Track day-1, day-7 and day-30 retention, the activation step and the share of users who return weekly.",
    "Your store listing is a landing page: test screenshots and use Apple's custom product pages and Google's store listing experiments.",
    "Ask for reviews after a success moment; iOS shows the system prompt at most three times a year.",
    "Notifications need permission on iOS and on Android 13 and later, so ask when the value is obvious.",
  ],
  sections: [
    {
      heading: "What is a mobile app growth strategy?",
      paragraphs: [
        "A growth strategy is the plan for how people will find your app, start using it, come back and tell others. It covers the app store listing, the first minutes inside the app, the reasons to return, and the channels that bring in new users. Most failed apps did not fail at code; they launched without a plan for any of these, then waited for downloads that never came.",
        "\"Growth hacking\" usually means looking for cheap, clever ways to grow fast. Some tactics work, but none of them rescue an app that people try once and delete. The order matters more than the tactics: retention first, conversion second, acquisition third.",
      ],
    },
    {
      heading: "Which numbers should you track after launch?",
      paragraphs: [
        "Downloads are the number everyone quotes and the one that says least. Set up analytics before launch and agree which of these the team reviews every week:",
      ],
      table: {
        caption: "The core mobile app growth metrics and what they tell you",
        headers: ["Metric", "What it measures", "What to do if it is weak"],
        rows: [
          ["Store conversion rate", "Share of store page visitors who install", "Test the icon, first screenshots and subtitle"],
          ["Activation rate", "Share of new users who complete the key first action", "Shorten sign-up, guide people to the first success"],
          ["Day-1, day-7, day-30 retention", "Share of a week's new users still active later", "Find where people drop off; add a reason to return"],
          ["Weekly active users", "People who use the app at least once a week", "Check notifications, content freshness and habits"],
          ["Rating and review count", "Store reputation that affects installs", "Fix the top complaints; ask happy users to rate"],
          ["Referral rate", "Share of users who invite someone", "Give both sides a clear, honest reward"],
        ],
      },
    },
    {
      heading: "How do you improve app retention?",
      paragraphs: [
        "Retention is decided in the first session. People should reach the moment the app is useful, such as a first booking, a first saved item or a first completed workout, before they are asked for anything that is not essential. After that, give them a reason to come back that is tied to their own goals:",
      ],
      bullets: [
        "Let people try the core feature before creating an account, where the app allows it.",
        "Offer Sign in with Apple and Google sign-in, and ask only for the details you need now.",
        "Save progress and preferences, so the second visit is faster than the first.",
        "Send notifications about things the user cares about, such as an order update or a reminder they set, not generic promotions.",
        "Release small improvements regularly, and say what changed in the release notes.",
        "Ask people who stop using the app why, with a one-question survey or an email.",
      ],
    },
    {
      heading: "How do you get more installs from the App Store and Google Play?",
      paragraphs: [
        "Your store listing works like a landing page: most people decide from the icon, the first few screenshots and the rating without reading the description. App store optimisation (ASO) is the work of improving that page and the keywords it appears for.",
        "Both stores now let you show different listings to different audiences. Apple's custom product pages let you publish up to 70 alternative versions of your App Store page, each with its own screenshots and, since October 2025, its own keywords, while product page optimisation tests variations against your default page. Google Play offers custom store listings for specific countries or campaigns, and store listing experiments to test icons, screenshots and descriptions. Use them to match each page to the reason people are searching, such as \"salon booking\" versus \"barber appointments\".",
      ],
    },
    {
      heading: "How do you get more app reviews?",
      paragraphs: [
        "Ask after a success moment, such as a completed booking or a delivered order, never at launch or in the middle of a task. Use the official in-app review prompts: on iOS the system shows its rating prompt to a user at most three times in a 365-day period, however often your app requests it, and Google Play also limits how often its in-app review appears. That makes timing more important than frequency.",
        "Reply to reviews, especially critical ones. A calm, specific reply shows future users that problems get fixed, and fixing the issue behind repeated complaints often does more for your rating than any prompt.",
      ],
    },
    {
      heading: "How should you use push notifications?",
      paragraphs: [
        "Notifications are the most direct growth channel an app has, and the easiest to burn. iOS has always required permission, and Android has required it since Android 13, so a user who declines the system prompt may never see one of your notifications. Ask at the moment the value is obvious, for example when someone books an appointment and would like a reminder, rather than on first launch.",
        "Once you have permission, keep it: let users choose which kinds of notification they get, send fewer and more relevant messages, and measure opt-outs alongside opens.",
      ],
    },
    {
      heading: "Which acquisition channels work for a new app?",
      paragraphs: [
        "The cheapest users are the ones you already reach. For a business app, that usually means existing customers before anyone else:",
      ],
      bullets: [
        "Your own customers: in-store signs, receipts, confirmation emails and your website.",
        "Referrals: a reward for both the person inviting and the person joining, with deep links that open the right screen.",
        "Search: a fast web page for each main use case, linking to the app, often brings steady installs.",
        "Apple Ads and Google App campaigns: worth testing once retention is healthy, starting with small budgets.",
        "Partnerships: local businesses, communities or influencers whose audience matches your users.",
        "In-app events and promotional content in both stores, for launches, seasonal offers and new features.",
      ],
    },
    {
      heading: "What does a realistic first-year growth plan look like?",
      paragraphs: ["Growth work changes as the app matures. A simple plan for the first year:"],
      table: {
        caption: "A first-year mobile app growth plan by phase",
        headers: ["Phase", "Focus", "Typical work"],
        rows: [
          ["Before launch", "Measurement and listing", "Analytics events, store screenshots, keywords, a waiting list"],
          ["Months 1–3", "Retention and activation", "Fix onboarding drop-off, crash fixes, first review requests"],
          ["Months 3–6", "Store conversion", "Screenshot and icon tests, custom product pages, review replies"],
          ["Months 6–12", "Acquisition", "Referrals, small paid tests, partnerships, new features from feedback"],
        ],
      },
    },
    {
      heading: "How does Kurchu help apps grow after launch?",
      paragraphs: [
        "We build growth into the first release rather than adding it later: analytics events agreed during discovery, deep links, notification preferences, review prompts at the right moments and store listings prepared with you. After launch, we review the numbers with you, fix what holds retention back and ship improvements in small, regular releases. You own the code, the analytics and the store accounts throughout.",
      ],
    },
  ],
  faqs: [
    {
      q: "How long does it take for a new app to get users?",
      a: "It depends far more on your existing audience than on the app. A business with customers, a mailing list or a shop can see its first users on launch day by inviting them directly. A brand-new product with no audience usually needs months of steady work on its store listing, search, referrals and partnerships, so plan the first year as a series of small experiments.",
    },
    {
      q: "Is paid advertising worth it for a new app?",
      a: "Only once people who install the app keep using it. Paying for installs into an app with weak retention means paying again every month for users who leave. Start with small tests on Apple Ads or Google App campaigns after the first few months, measure the cost of a retained user rather than an install, and scale only the campaigns that pay back.",
    },
    {
      q: "What is a good retention rate for an app?",
      a: "It varies widely by category, so published averages are a rough guide at best. A meditation app, a banking app and a food ordering app have very different natural usage patterns. Compare your own day-1, day-7 and day-30 retention month by month instead, and look for the steps where most people drop off, which is where the biggest gains usually are.",
    },
    {
      q: "Do growth hacks still work for mobile apps?",
      a: "Some do, such as two-sided referral rewards, deep links that skip steps, or asking for reviews after a success moment. They work because they make a good app easier to try and share, not because they trick anyone. Tactics that spam contacts, fake urgency or hide cancellation tend to harm ratings and can break App Store and Google Play rules.",
    },
  ],
  relatedLinks: [
    { href: "/app-cost-estimator", label: "Estimate the cost of your app" },
    { href: "/blog/mobile-apps-for-business", label: "Mobile apps for business: the real benefits" },
    { href: "/blog/how-to-build-an-app", label: "How to build an app: a step-by-step guide" },
    { href: "/services/mvp-app-development", label: "MVP app development for startups" },
    { href: "/process", label: "How we run projects, including launch" },
  ],
};
