import type { BlogPost } from "../blog";
import { firstReleaseFor } from "../pricing-copy";

// "Education App Development" cluster from the keyword workbook: how to create an educational app,
// education app development cost, build an educational app. Rules checked December 2026: Apple's
// Kids Category (no third-party advertising or analytics), Google Play Families policy (certified
// ad SDKs only, no personalised ads; Teacher Approved is opt-in), amended US COPPA Rule
// (compliance from 22 April 2026), the ICO Children's Code, FERPA for US school records.
const learning = firstReleaseFor(["accounts", "profiles", "streaming", "subscriptions", "push", "analytics", "admin"]);

export const howToCreateAnEducationalApp: BlogPost = {
  slug: "how-to-create-an-educational-app",
  title: "How to create an educational app: types, features, children's privacy and cost",
  seoTitle: "How to Create an Educational App: Features, Rules & Cost",
  excerpt:
    "How to build an educational app that people learn from: choose the type, plan lessons and progress, design for children's privacy rules on both stores, and price the first release.",
  metaDescription:
    "How to create an educational app: choose the type, plan lessons and progress, follow children's privacy rules, and price the first release.",
  category: "Product strategy",
  date: "2026-12-23",
  readTime: "10 min read",
  image: "/blog/how-to-create-an-educational-app.svg",
  imageAlt: "Illustration of a phone showing a lesson with a progress ring, a book and a graduation cap",
  keywords: [
    "how to create an educational app",
    "build an educational app",
    "create an educational app",
    "education app development cost",
    "e-learning app development",
    "kids learning app development",
  ],
  summary: `To create an educational app, decide who learns and who pays (learners, parents or schools), design short lessons with visible progress, and plan for children's privacy rules if under-13s may use it. A first release with accounts, video lessons, progress tracking, subscriptions and an admin panel is estimated at ${learning.price} with our price table, about ${learning.weeks}.`,
  cta: {
    title: "Price your learning app",
    body: "Describe your learners and how lessons work. The free AI estimator lists the features and prices a first release in about ten seconds.",
    href: "/app-cost-estimator",
    label: "Estimate my app",
  },
  takeaways: [
    "Decide who learns, who pays and who manages: learners, parents and schools need different features.",
    "Short lessons, visible progress and timely reminders matter more than the number of features.",
    "Apps for children face stricter store rules: no third-party ads or analytics in Apple's Kids Category.",
    "COPPA in the US, the Children's Code in the UK and FERPA for US school records may apply.",
    `With our price table, a first release is estimated at ${learning.price}.`,
  ],
  sections: [
    {
      heading: "What types of educational apps are there?",
      paragraphs: [
        "\"Educational app\" covers very different products, and the type decides the features, the rules and how the app makes money:",
      ],
      table: {
        caption: "Types of educational apps and what each one needs",
        headers: ["Type", "Who it serves", "Key features"],
        rows: [
          ["Course or tutoring app", "Adult learners, professionals", "Video lessons, quizzes, certificates, subscriptions"],
          ["Kids learning app", "Children, with parents paying", "Games, rewards, parental controls, no ads"],
          ["Language app", "Self-learners of all ages", "Short daily lessons, audio, streaks, spaced repetition"],
          ["School or academy app", "Students, parents, teachers", "Timetables, homework, attendance, messages, fees"],
          ["Exam preparation app", "Students before a test", "Question banks, mock exams, scores by topic"],
          ["Corporate training app", "Employees", "Assigned courses, compliance tracking, reports"],
        ],
      },
    },
    {
      heading: "What features does an educational app need?",
      paragraphs: [
        "A good first release lets someone start learning quickly and see that they are making progress. The features most learning apps need at launch:",
      ],
      bullets: [
        "Accounts and profiles, including parent and child profiles if children use the app.",
        "Lessons in short units: video, audio, text or interactive exercises.",
        "Quizzes and practice with instant feedback.",
        "Progress tracking: completed lessons, scores and streaks the learner can see.",
        "Reminders through push notifications, which the learner or parent controls.",
        "Offline access for lessons, useful on commutes and in classrooms with poor Wi-Fi.",
        "Payments: subscriptions, one-off course purchases or school licences.",
        "An admin panel to publish lessons, manage users and see reports without a developer.",
      ],
    },
    {
      heading: "How do you design an app that people actually learn from?",
      paragraphs: [
        "Learning apps compete with every other app on the phone for a few minutes of attention, so design matters as much as content. Keep lessons short enough to finish in one sitting, show progress after every session, and bring learners back to material they are about to forget rather than only moving forward. Test early versions with real learners, and with teachers if the app is for schools, because what looks clear to the team often is not clear to a ten-year-old or a busy parent.",
        "Accessibility is part of good teaching: captions on video, readable text sizes, sufficient contrast and support for screen readers widen your audience and are expected by schools and public bodies.",
      ],
    },
    {
      heading: "What rules apply to educational apps for children?",
      paragraphs: [
        "If children may use your app, plan for these from the first design, because they change which analytics, advertising and sign-up flows you can use:",
      ],
      bullets: [
        "Apple's Kids Category: apps listed there may not include third-party advertising or analytics, and must meet Apple's privacy rules for children.",
        "Google Play Families policy: apps aimed at children may only use ad SDKs certified for families and may not show personalised ads. Compliant apps can apply for the Teacher Approved programme, though inclusion is not guaranteed.",
        "US COPPA: the amended rule, with compliance required from 22 April 2026, requires verifiable parental consent before collecting personal information from children under 13.",
        "UK Children's Code: the ICO's Age Appropriate Design Code expects high privacy settings by default for services likely to be used by under-18s.",
        "US schools: student education records are protected by FERPA, and many districts ask vendors to sign their own data privacy agreements.",
      ],
    },
    {
      heading: "How much does it cost to create an educational app?",
      paragraphs: [
        `It depends on the type and the features. Using our published price table, a first release with accounts and profiles, video lessons, subscriptions, push reminders, progress analytics and an admin panel for publishing lessons is estimated at ${learning.price}, built once for iOS and Android with a ready-made design system. That takes about ${learning.weeks}.`,
        "Interactive games, AI tutoring, live classes, offline downloads and multiple languages each add to that. For school apps with timetables, attendance and fees, our school management app plan shows the features and price of a first release.",
      ],
    },
    {
      heading: "How do educational apps make money?",
      paragraphs: [
        "Subscriptions are the most common model for consumer learning apps, often with a free first lesson or trial. Course apps also sell individual courses, kids apps usually sell a family subscription to parents, and school and corporate apps are sold as licences per school, class or employee. Avoid advertising in apps for children: the store rules above make it restrictive, and parents and schools distrust it.",
      ],
    },
    {
      heading: "How does Kurchu build educational apps?",
      paragraphs: [
        "We start with a discovery sprint to define the learners, the lesson format and the privacy rules that apply, then give you a written scope with a fixed price per phase. One senior team designs and builds the app for iOS and Android, the admin panel for your content team and the backend, tests with real learners and launches to both stores. You own all of the code, content and store accounts.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I create an educational app without coding?",
      a: "For a simple course or a prototype, yes: course platforms and no-code builders can publish lessons quickly and are a good way to test demand. A custom app makes sense when you need your own learning experience, offline lessons, a school or parent portal, or full control over children's data, which off-the-shelf tools often cannot provide in the way schools and the app stores expect.",
    },
    {
      q: "How long does it take to build an educational app?",
      a: `A focused first release with accounts, lessons, quizzes, progress tracking, subscriptions and an admin panel takes about ${learning.weeks} with our process, built once for iOS and Android. Games, live classes, AI tutoring or several languages add time. Creating the lessons themselves often takes longer than the app, so start writing content while the app is being designed.`,
    },
    {
      q: "Do I need parental consent for a kids learning app?",
      a: "Usually, yes. In the US, COPPA requires verifiable parental consent before collecting personal information from children under 13, and the UK Children's Code expects privacy-friendly defaults for under-18s. Many kids apps avoid collecting children's personal data at all, with the parent creating the account. Your legal adviser should confirm the approach for your markets before launch.",
    },
    {
      q: "Should an educational app be built for iPhone, Android or both?",
      a: "Usually both, from one Flutter or React Native codebase, because families, students and schools use a mix of devices. Tablets matter more than in most categories, especially iPads in schools and Android tablets at home, so the design should work well on larger screens. A web version for teachers or parents is often useful alongside the mobile app.",
    },
  ],
  relatedLinks: [
    { href: "/app-cost-estimator", label: "Estimate the cost of your learning app" },
    { href: "/app-ideas/school-management-app", label: "School management app: features and cost" },
    { href: "/blog/uk-gdpr-checklist-for-mobile-apps", label: "UK GDPR checklist for mobile apps" },
    { href: "/blog/how-to-build-an-app", label: "How to build an app: a step-by-step guide" },
    { href: "/services/mobile-app-design", label: "Mobile app design services" },
  ],
};
