import type { BlogPost } from "../blog";

// "App Security, Risk & Deployment" cluster from the keyword workbook: mobile app development risk
// management, mobile deployment, mobile application deployment strategy, how to secure mobile
// applications. Based on the OWASP Mobile Top 10 (2024 final release) and OWASP MASVS v2 control
// groups; store release facts (App Store phased release over 7 days, Play staged rollouts) checked
// December 2026.
export const mobileAppSecurityChecklist: BlogPost = {
  slug: "mobile-app-security-checklist",
  title: "Mobile app security checklist: OWASP risks, safe releases and what to ask your developer",
  seoTitle: "Mobile App Security Checklist (OWASP 2024) for Businesses",
  excerpt:
    "A practical mobile app security checklist built on the OWASP Mobile Top 10: secrets, data storage, authentication, network security, third-party SDKs, and a safe deployment strategy.",
  metaDescription:
    "A mobile app security checklist built on the OWASP Mobile Top 10 2024: secrets, storage, authentication, network, SDKs and a safe release strategy.",
  category: "Engineering",
  date: "2026-12-23",
  readTime: "11 min read",
  image: "/blog/mobile-app-security-checklist.svg",
  imageAlt: "Illustration of a phone protected by a shield with a padlock and a checklist",
  keywords: [
    "mobile app security checklist",
    "how to secure mobile applications",
    "OWASP mobile top 10",
    "mobile app development risk management",
    "mobile application deployment strategy",
    "mobile deployment",
  ],
  summary:
    "Secure a mobile app by keeping secrets off the device, storing sensitive data only in the iOS Keychain or Android Keystore, enforcing authentication on the server, using HTTPS everywhere, vetting every third-party SDK and releasing in stages. The OWASP Mobile Top 10 lists the risks to check, and OWASP MASVS turns them into testable requirements.",
  cta: {
    title: "Building an app that handles sensitive data?",
    body: "Describe it to the free AI estimator: regulated data is priced in, and you get the features and timeline for a first release.",
    href: "/app-cost-estimator",
    label: "Estimate my app",
  },
  takeaways: [
    "Anything shipped inside the app can be extracted: keep API keys and secrets on your server.",
    "Authorisation must happen on the server; the app's own checks can be bypassed.",
    "Store tokens and sensitive data only in the iOS Keychain or Android Keystore.",
    "Every third-party SDK is code you ship: review what it collects and keep it updated.",
    "Release in stages, with App Store phased release and Google Play staged rollouts, and watch crash rates.",
  ],
  sections: [
    {
      heading: "Why does mobile app security need its own checklist?",
      paragraphs: [
        "A mobile app runs on a device you do not control. Anyone can download it, unpack it, read the strings inside it, watch its network traffic and run it on a modified phone. That changes the rules compared with a website: the app itself can never be trusted to keep secrets or enforce permissions, so security has to be designed across the app, the backend and the release process together.",
        "The OWASP Mobile Top 10, last updated in its 2024 final release, lists the most common mobile risks. OWASP's Mobile Application Security Verification Standard (MASVS) turns them into requirements a team can build and test against, grouped into storage, cryptography, authentication, network, platform, code, resilience and privacy.",
      ],
    },
    {
      heading: "What are the OWASP Mobile Top 10 risks?",
      paragraphs: ["The 2024 list, with the question to ask your developer about each risk:"],
      table: {
        caption: "OWASP Mobile Top 10 (2024) and what to check",
        headers: ["Risk", "What it means", "What to check"],
        rows: [
          ["M1 Improper credential usage", "Hard-coded keys, tokens or passwords", "No secrets in the app; keys rotated on the server"],
          ["M2 Inadequate supply chain security", "Vulnerable or malicious libraries and SDKs", "Dependency list reviewed and kept up to date"],
          ["M3 Insecure authentication / authorisation", "Weak login, or permissions checked only in the app", "Every request authorised on the server"],
          ["M4 Insufficient input / output validation", "Untrusted data reaching databases or web views", "Server-side validation; safe web view settings"],
          ["M5 Insecure communication", "Data sent without proper encryption", "HTTPS only; certificate checks not disabled"],
          ["M6 Inadequate privacy controls", "Collecting or exposing more personal data than needed", "Data minimisation; consent; accurate store privacy labels"],
          ["M7 Insufficient binary protections", "App easy to reverse-engineer or tamper with", "Obfuscation and integrity checks where the risk justifies it"],
          ["M8 Security misconfiguration", "Debug settings, exported components, loose permissions", "Release build reviewed; only needed permissions"],
          ["M9 Insecure data storage", "Sensitive data in plain files, logs or backups", "Keychain / Keystore for secrets; nothing sensitive in logs"],
          ["M10 Insufficient cryptography", "Weak or home-made encryption", "Platform crypto libraries and current algorithms"],
        ],
      },
    },
    {
      heading: "How do you protect API keys and user data in a mobile app?",
      paragraphs: [
        "Treat everything inside the app package as public. API keys for payment providers, AI services or databases belong on your server, which the app calls with the user's own session; the app should never be able to reach a paid service directly with your master key.",
      ],
      bullets: [
        "Store session tokens and other secrets only in the iOS Keychain or Android Keystore, never in plain preferences or files.",
        "Keep personal data on the device to the minimum the app needs, and exclude sensitive files from backups.",
        "Remove personal data, tokens and full responses from logs and crash reports before release.",
        "Hide sensitive screens in the app switcher snapshot, for example banking or health details.",
        "Use short-lived access tokens with refresh tokens, and let users sign out of all devices.",
      ],
    },
    {
      heading: "How should authentication and network security work?",
      paragraphs: [
        "Login should use well-tested building blocks: Sign in with Apple, Google sign-in, passkeys or an established identity service, with multi-factor authentication for accounts that hold money or sensitive data. The decisive rule is that the server checks every request: whether this user may see this record or perform this action. Hiding a button in the app is not a security control.",
        "All traffic should use HTTPS. iOS App Transport Security and Android's default network security configuration already block unencrypted connections in modern apps, so treat any exception as something to justify in writing. Certificate pinning can add protection for high-risk apps such as banking, but needs a plan for rotating certificates so a renewal does not lock every user out.",
      ],
    },
    {
      heading: "How risky are third-party SDKs?",
      paragraphs: [
        "Analytics, advertising, crash reporting, chat and payment SDKs run with the same access as your own code, and they are one of the most common sources of both security and privacy problems. Before adding one, check who maintains it, what data it collects and whether that matches your store privacy labels and consent flows. Keep a list of every dependency, update them regularly, and remove SDKs you no longer use.",
        "For apps that need to know a request comes from a genuine copy of the app on a real device, Google's Play Integrity API and Apple's App Attest let your server check that before trusting sensitive requests.",
      ],
    },
    {
      heading: "What is a safe mobile app deployment strategy?",
      paragraphs: [
        "Unlike a website, a bad mobile release cannot be rolled back instantly: users keep the version they installed. That is why releases should reach people gradually:",
      ],
      bullets: [
        "Build every release in an automated pipeline, signed with keys that only the pipeline and named people can use.",
        "Test with internal testers first, through TestFlight on iOS and internal and closed testing tracks on Google Play.",
        "Use App Store phased release, which spreads an update over seven days, and Google Play staged rollouts to a small percentage first.",
        "Watch crash-free rates and error reports during the rollout, and pause it if they drop.",
        "Keep a server-side switch to turn off a broken feature, and a minimum-version check to require an update when it is needed.",
        "Have a written plan for incidents: who decides, who fixes, and how users are told.",
      ],
    },
    {
      heading: "How do you manage security risk during development?",
      paragraphs: [
        "Security is cheapest when it is part of the plan. During discovery, list the data the app handles and the worst things that could happen to it, and decide the controls each one needs. Review code for security on every change, scan dependencies automatically, and test against MASVS requirements before launch. For apps handling payments, health or financial data, an independent penetration test before launch is worth the cost.",
      ],
    },
    {
      heading: "How does Kurchu build secure apps?",
      paragraphs: [
        "We design security into the first sprint: a data and threat review during discovery, secrets kept on the server, Keychain and Keystore storage, server-side authorisation, dependency scanning and a reviewed release build. Releases go out through TestFlight and Play testing tracks, then phased and staged rollouts with crash monitoring. You own the code, signing keys and store accounts, and we document the security decisions for your auditors.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can a mobile app keep an API key secret?",
      a: "No. Anything shipped inside an app can be extracted by someone determined, even if it is obfuscated. Keep secret keys on your own server and have the app call your server, which checks the user's session and then calls the paid or sensitive service. Keys that must live in the app, such as some public map keys, should be restricted to your app and to minimal permissions.",
    },
    {
      q: "Do I need a penetration test for my app?",
      a: "For apps that handle payments, health, financial or children's data, an independent penetration test before launch and after major changes is a sensible investment, and some clients and regulators expect one. For simpler apps, a security review against the OWASP MASVS requirements, automated dependency scanning and careful release reviews usually give good protection for far less cost.",
    },
    {
      q: "Is a Flutter or React Native app less secure than a native app?",
      a: "Not inherently. The main risks, such as hard-coded secrets, weak server-side authorisation, insecure storage and unvetted SDKs, are the same whichever framework you use. Both frameworks can use the iOS Keychain, the Android Keystore and the platform's network security. What matters is how the app and its backend are designed, reviewed and tested, not the framework itself.",
    },
    {
      q: "How quickly can a security fix reach users?",
      a: "A server-side fix can go live immediately, which is one reason to keep business logic and checks on the server. An app fix needs a new build, store review and users to update, which usually takes days. A server-side feature switch and a minimum-version check let you disable a vulnerable feature and require the update while the fix rolls out.",
    },
  ],
  relatedLinks: [
    { href: "/blog/uk-gdpr-checklist-for-mobile-apps", label: "UK GDPR checklist for mobile apps" },
    { href: "/technology", label: "Our technology and engineering standards" },
    { href: "/services/android-app-development", label: "Android app development" },
    { href: "/services/ios-app-development", label: "iOS app development" },
    { href: "/app-cost-estimator", label: "Estimate the cost of your app" },
  ],
};
