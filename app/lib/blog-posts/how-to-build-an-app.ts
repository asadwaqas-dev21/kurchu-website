import type { BlogPost } from "../blog";
import { MVP_WEEKS, PRICE_EXAMPLES, PRICE_SCOPE } from "../pricing-copy";

// The "How to Build an App" cluster from the keyword workbook: a bridge from informational
// searches ("how hard is it to make an app", "how do I get an app developed") to the services.
// Prices and timelines come from lib/pricing-copy.ts, so they always match the estimator.
export const howToBuildAnApp: BlogPost = {
  slug: "how-to-build-an-app",
  title: "How to build an app: a step-by-step guide for businesses",
  seoTitle: "How to Build an App: Step-by-Step Guide for Businesses",
  excerpt:
    "How hard is it to build an app, and how do you get one made? The steps from idea to app store, the four ways to build it, and realistic costs and timelines.",
  category: "Product strategy",
  date: "2026-12-05",
  readTime: "10 min read",
  image: "/blog/how-to-build-an-app.svg",
  imageAlt: "Illustration of an idea, a wireframe and code leading step by step to a finished app on a phone",
  keywords: [
    "how to build an app",
    "how hard is it to make an app",
    "how to get an app developed",
    "how to get an app made for my business",
    "how to turn code into an app",
    "how to make a mobile app",
    "app development steps",
  ],
  summary: `To build an app, define the problem and the people it serves, choose who will build it, scope a focused first release, design and test the key screens, build and test on real phones, then publish to the App Store and Google Play. With an experienced team, a focused first release typically takes ${MVP_WEEKS}.`,
  cta: {
    title: "Plan and price your own app",
    body: "Describe your idea and the free AI estimator lists the features, a timeline and the price for a first release, in about ten seconds.",
    href: "/app-cost-estimator",
    label: "Estimate my app",
  },
  takeaways: [
    "Building an app is rarely the hard part; deciding what the first version must do is.",
    "Business owners have four routes: learn to code, an AI or no-code builder, a freelancer, or an agency.",
    `A focused first release built by an experienced team typically takes ${MVP_WEEKS}.`,
    "Open the Apple and Google developer accounts in your company's name, and start early.",
    "Plan a budget for updates after launch: every app needs maintenance each year.",
  ],
  sections: [
    {
      heading: "How hard is it to make an app?",
      paragraphs: [
        "It depends on the app and on who builds it. A simple personal app, such as a to-do list that lives on your own phone, is a realistic first project for a beginner with a good course. A business app is different: it usually needs accounts, a backend to store data, payments or bookings, security for customers' personal information, versions for iPhone and Android, and approval from Apple and Google. That is a real software project, with design, engineering, testing and launch work.",
        "For most business owners, though, the hard part is not the code. It is deciding exactly what the first version must do, saying no to everything else for now, and choosing the right people to build it. Get those decisions right and the build itself becomes a well-understood process.",
      ],
    },
    {
      heading: "What are the steps to build an app?",
      paragraphs: [
        "Whoever writes the code, every successful app goes through the same stages. Skipping one rarely saves time; it usually moves the cost to later, when changes are more expensive:",
      ],
      bullets: [
        "Define the problem: who the app is for and the one job it must do for them.",
        "Check demand: talk to potential customers and study competing apps before spending on code.",
        "Choose how it will be built: yourself, with an AI or no-code builder, with a freelancer or with an agency.",
        "Scope a first release (an MVP): the smallest version that lets real users complete that job.",
        "Design the user flows and test a clickable prototype with a handful of real users.",
        "Build the app and its backend, reviewing installable builds on your own phone as you go.",
        "Test on real iPhones and Android phones, including older devices and slow connections.",
        "Publish to the App Store and Google Play, then measure, fix and improve from real usage.",
      ],
    },
    {
      heading: "How do you get an app developed if you can't code?",
      paragraphs: [
        "Most business owners never write the code themselves. There are four realistic routes, each suited to a different kind of app. Our guides on AI app builders and on agencies, freelancers and offshore teams compare them in more depth.",
      ],
      table: {
        caption: "Four ways to get an app built",
        headers: ["Route", "Best for", "Watch out for"],
        rows: [
          ["Learn to code yourself", "Simple apps, and technical founders with time to learn", "Months of learning before you can ship a business-grade app"],
          ["AI or no-code app builder", "Prototypes, internal tools and testing an idea quickly", "Limits on custom features, performance and owning the code"],
          ["Freelancer", "Small apps with a clear, written specification", "One person covering design, backend, testing and launch"],
          ["App development agency", "Business apps that need design, a backend, both stores and support", "Higher cost than a freelancer; check who actually does the work"],
        ],
      },
    },
    {
      heading: "How do you turn code into an app on the App Store and Google Play?",
      paragraphs: [
        "Code becomes an app people can download only after it is packaged, signed and approved by Apple and Google. A development team handles the technical steps, but the accounts and several decisions belong to you:",
      ],
      bullets: [
        "Join the Apple Developer Program (US$99 a year) and open a Google Play Console account (a one-time US$25 fee), both in your company's name.",
        "Organisation accounts ask for a D-U-N-S number, which can take several days to obtain, so apply early.",
        "The app is built in release mode and digitally signed, so each store can verify it really comes from you.",
        "Each store needs a listing: name, description, screenshots, a privacy policy and an accurate privacy declaration.",
        "Builds go to testers first, through TestFlight on iOS and testing tracks on Google Play.",
        "Apple and Google review every new app and update; a rejection is fixed and resubmitted.",
        "New personal Google Play accounts currently need a closed test with at least 12 testers for 14 days before going public, which is one more reason to register as a company.",
      ],
    },
    {
      heading: "How much does it cost and how long does it take to build an app?",
      paragraphs: [
        `It depends on what the first release must do. With Kurchu, ${PRICE_SCOPE}. ${PRICE_EXAMPLES}`,
        `Time follows scope in the same way. A focused first release built for iOS and Android from one codebase typically takes ${MVP_WEEKS} from discovery to store launch; payments, live tracking, several user roles or a custom design push it towards the long end. After launch, plan for hosting, the developer account fees and regular updates, because every new iOS and Android version brings changes.`,
      ],
    },
    {
      heading: "What are the most common mistakes when building an app?",
      paragraphs: ["The problems we see most often when founders come to us after a first attempt are:"],
      bullets: [
        "Building every feature at once instead of a focused first release.",
        "Paying for code before talking to a single potential customer.",
        "Choosing a builder on price alone, without checking their launched apps or the contract.",
        "Leaving the code, backend or store accounts in a developer's name instead of the company's.",
        "Testing only on the developer's own phone, then discovering problems on customers' devices.",
        "Treating launch as the finish line, with no budget for fixes, updates and improvements.",
      ],
    },
    {
      heading: "How does Kurchu build apps for businesses?",
      paragraphs: [
        "We run the whole journey with one senior team: a short discovery sprint, a written scope with a fixed price per phase, design and engineering in overlapping sprints with an installable build at every demo, testing on real devices, and launch to both stores. You own all of the code, designs and store accounts from day one, and the free AI estimator shows the features, timeline and price for your own idea before you speak to anyone.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I build an app myself with no coding experience?",
      a: "Yes, for simple apps. AI and no-code builders can produce a working prototype or internal tool in days, and online courses can teach the basics in a few months. A customer-facing business app that takes payments, protects personal data and passes store review is harder: most business owners get further, faster, by validating the idea themselves and hiring a team to build it.",
    },
    {
      q: "Do I need an app idea that has never been done before?",
      a: "No. Most successful apps improve on something that already exists: a faster booking flow, a better local service, or a tool built for one industry's way of working. Competing apps prove that people want the job done. What matters is a clear reason your customers would switch or download, which is worth testing with real conversations before any money is spent on design and code.",
    },
    {
      q: "Should I build my app for iPhone or Android first?",
      a: "If your customers use both, build both from one Flutter or React Native codebase, which usually costs much less than two separate native apps. Launch on one platform first only when your audience clearly favours it, or the product relies on platform-specific features. Platform share varies by country and by customer group, so check your own customers rather than national averages.",
    },
    {
      q: "Who owns the app when an agency builds it?",
      a: "You should, completely. Before signing, confirm in the contract that the source code, designs, backend and store listings transfer to your company, and that the Apple and Google developer accounts are in your name from the start. Kurchu works this way by default: clients own all code, designs and documentation, so you can change developers later without rebuilding or losing your app's reviews.",
    },
  ],
  relatedLinks: [
    { href: "/app-cost-estimator", label: "Estimate the cost and timeline of your app" },
    { href: "/services/mvp-app-development", label: "MVP app development for startups" },
    { href: "/blog/how-long-does-it-take-to-build-an-mvp", label: "How long does it take to build an MVP app?" },
    { href: "/blog/app-agency-vs-freelancer-vs-offshore-team", label: "Agency, freelancer, offshore team or in-house?" },
    { href: "/blog/ai-app-builder-vs-app-development-team", label: "AI app builder or a development team?" },
    { href: "/blog/mobile-apps-for-business", label: "Mobile apps for business: the real benefits" },
    { href: "/blog/mobile-app-security-checklist", label: "Mobile app security checklist before launch" },
    { href: "/blog/app-growth-strategy", label: "App growth strategy for the first year" },
    { href: "/mobile-app-development", label: "Mobile app development services" },
  ],
};
