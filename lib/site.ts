export const site = {
  name: "AI Wrapper",
  url: "https://aiwrapper.tech",
  email: "contact@aiwrapper.tech",
  location: "Mumbai, India",
  description:
    "AI Wrapper is a development and digital marketing company. We design and build premium websites, apps, custom software and e-commerce stores, then grow them with viral content, SEO, AEO, GEO and performance ads on Meta, Google and ChatGPT.",
};

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  short: string;
  intro: string;
  summary: string;
  highlights: { title: string; body: string }[];
  capabilities: { title: string; body: string }[];
  outcomes: string[];
  stack: string[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "development",
    index: "01",
    name: "Development",
    tagline: "Premium, not vibe\u2011coded.",
    summary:
      "Your website, store or app is where people decide whether to trust you. We design it around your brand and engineer it to load fast, rank well and sell, so it looks like a premium company built it. Because one did.",
    highlights: [
      {
        title: "Websites",
        body: "Custom-designed sites and landing pages, fast and built to convert.",
      },
      {
        title: "E-commerce stores",
        body: "Your own store with payments and delivery built in, and no platform commission.",
      },
      {
        title: "Mobile apps",
        body: "Polished iOS and Android apps your customers keep on their home screen.",
      },
      {
        title: "Custom software",
        body: "Dashboards, portals and tools shaped around how your business works.",
      },
    ],
    short:
      "New-age websites, apps, custom software and e-commerce stores, designed to look like your brand not like every other template on the internet.",
    intro:
      "AI tools have made it easy to generate a website in an afternoon, which is why so many now look the same: the purple gradient, the centred headline, three identical cards. We design and engineer from your brand outward. Custom typography, layout and motion, plus fast and accessible code, make your product feels considered, earns trust and converts.",
    capabilities: [
      {
        title: "Websites",
        body: "Custom-designed marketing sites and landing pages in Next.js, built for speed, search and conversion.",
      },
      {
        title: "E-commerce stores",
        body: "Your own store with payment gateway and delivery integration, and no platform commission on every sale.",
      },
      {
        title: "Mobile apps",
        body: "iOS and Android apps in React Native or Flutter, with polished interfaces and AI features where they help.",
      },
      {
        title: "Custom software",
        body: "Dashboards, portals, booking systems and internal tools shaped around how your business actually works.",
      },
      {
        title: "Payments and integrations",
        body: "Razorpay, Stripe and UPI payments, delivery partners, CRMs and accounting software connected end to end.",
      },
      {
        title: "Design systems",
        body: "Typography, colour, components and motion defined once, so every new page stays on brand.",
      },
    ],
    outcomes: [
      "A custom design, approved before a line of code is written",
      "A fast, accessible build with clean, documented code",
      "Payments, delivery, analytics and SEO set up from day one",
      "Full ownership of the code, the domain and your customer data",
    ],
    stack: [
      "Next.js",
      "React",
      "React Native",
      "Flutter",
      "Node.js",
      "Python",
      "Razorpay",
      "Stripe",
      "Shiprocket",
    ],
    faqs: [
      {
        q: "What does \u201cvibe-coded\u201d mean, and why avoid it?",
        a: "It describes sites generated quickly with AI tools and default templates. They work, but they tend to look identical: same gradients, same layouts, same stock sections. Visitors cannot tell your brand from the next one. We use AI to work faster, but every design decision is made by people, for your brand.",
      },
      {
        q: "Why build a custom store instead of using Shopify?",
        a: "Hosted platforms are a good way to start, but you pay a monthly plan, often extra transaction fees, and a subscription for most apps you add, and the costs grow as you sell more. A custom store is a one-time build you own: you pay only your payment gateway\u2019s fee, keep full control of checkout and design, and own your customer data.",
      },
      {
        q: "Do you integrate payments and delivery?",
        a: "Yes. We integrate payment gateways such as Razorpay and Stripe, including UPI, cards and wallets, and delivery partners such as Shiprocket, with order tracking, invoices and notifications for your customers.",
      },
      {
        q: "Will we own the code?",
        a: "Yes. The code, design files, domain and data are yours. We document the build so any developer can work on it later.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    index: "02",
    name: "New-Age Digital Marketing",
    tagline: "Content people actually share.",
    summary:
      "Attention is earned in the feed and decided in search. We make content people stop for, make sure you are found on Google and inside AI assistants, then scale what works with paid media measured against revenue.",
    highlights: [
      {
        title: "Viral content",
        body: "Hook-first reels and short-form video, not generic AI clips.",
      },
      {
        title: "SEO, AEO and GEO",
        body: "Rank on Google, be the answer, and get cited by ChatGPT and Gemini.",
      },
      {
        title: "Paid ads",
        body: "Meta Ads, Google Ads and ChatGPT Ads, built around intent and margin.",
      },
      {
        title: "Performance and e-commerce",
        body: "Tracking, attribution, shopping campaigns and cart recovery.",
      },
    ],
    short:
      "No boring AI reels. We make content built to go viral, then make sure you are found everywhere people search: Google, social feeds and AI assistants.",
    intro:
      "Feeds are full of the same faceless AI reels: stock voiceover, generic captions, nothing anyone remembers. We do the opposite: content with a real hook, a real story and a native feel for each platform. Then we back it with search. Your customers no longer search in one place. They ask Google, scroll Instagram, and increasingly ask ChatGPT, Gemini or Perplexity for a recommendation. We build visibility across every one of those surfaces, then turn it into pipeline with paid media measured against revenue.",
    capabilities: [
      {
        title: "Viral content and reels",
        body: "Hook-first short-form video, scripted and edited for each platform. Content people watch to the end and share, not template AI clips.",
      },
      {
        title: "SEO",
        body: "Technical foundations, content and authority that earn rankings in classic search, still the base everything else draws from.",
      },
      {
        title: "AEO: answer engine optimisation",
        body: "Content structured to be the direct answer in featured snippets, AI Overviews and voice results.",
      },
      {
        title: "GEO: generative engine optimisation",
        body: "Making your brand the source that ChatGPT, Gemini, Perplexity and Claude cite and recommend.",
      },
      {
        title: "Social media marketing",
        body: "Strategy, content and community across the platforms where your audience actually spends time.",
      },
      {
        title: "Meta Ads",
        body: "Full-funnel campaigns on Instagram, Facebook and WhatsApp, with creative tested continuously.",
      },
      {
        title: "Google Ads",
        body: "Search, YouTube, Shopping and Performance Max, structured around intent and margin.",
      },
      {
        title: "ChatGPT Ads",
        body: "Early-mover planning and campaigns for advertising inside AI assistants as those placements open up.",
      },
      {
        title: "Performance marketing",
        body: "Tracking, attribution and conversion optimisation, so spend is judged by revenue rather than clicks.",
      },
      {
        title: "E-commerce marketing",
        body: "Catalogue ads, shopping campaigns, abandoned-cart flows and retention for stores you own, without paying a platform on every sale.",
      },
    ],
    outcomes: [
      "A content engine: hooks, scripts and edits made for each platform",
      "A visibility audit across search, answer engines and AI assistants",
      "A content and technical roadmap for SEO, AEO and GEO",
      "Paid campaigns with clean tracking and attribution",
      "Reporting tied to leads, revenue and cost of acquisition",
    ],
    stack: [
      "Instagram Reels",
      "YouTube Shorts",
      "Google Search",
      "AI Overviews",
      "ChatGPT",
      "Gemini",
      "Perplexity",
      "Meta",
      "Google Ads",
      "GA4",
    ],
    faqs: [
      {
        q: "Do you make AI-generated reels?",
        a: "Not the generic kind. We use AI to research trends and speed up editing, but every piece starts with a human-written hook and story built for your brand. Faceless template reels are easy to make and easy to scroll past. We make content people stop for.",
      },
      {
        q: "What is the difference between SEO, AEO and GEO?",
        a: "SEO earns rankings in search results. AEO (answer engine optimisation) makes your content the direct answer in featured snippets, AI Overviews and voice. GEO (generative engine optimisation) makes your brand a source that AI assistants such as ChatGPT, Gemini and Perplexity cite and recommend. They build on each other, so we run them together.",
      },
      {
        q: "Is traditional SEO still worth it?",
        a: "Yes. AI assistants and answer engines draw heavily on the open web, so strong technical SEO, useful content and real authority remain the foundation. What has changed is how that content needs to be structured and where success is measured.",
      },
      {
        q: "Can we advertise inside ChatGPT?",
        a: "Advertising inside AI assistants is new and rolling out in stages. We help brands get ready, plan and run campaigns where placements are available, and build organic visibility in AI answers through GEO in the meantime.",
      },
    ],
  },
];

export const homeFaqs: Faq[] = [
  {
    q: "What does AI Wrapper do?",
    a: "AI Wrapper is a development and digital marketing company based in Mumbai. We build premium websites, apps, custom software and e-commerce stores, and we grow them with viral content, SEO, AEO, GEO and paid ads on Meta, Google and ChatGPT.",
  },
  {
    q: "Can we hire you for just one of the two?",
    a: "Yes. Many clients start with a new website or store, others come to us only for content and ads. The two work best together, because the people building your site understand the campaigns that will send traffic to it.",
  },
  services[0].faqs[0],
  services[0].faqs[1],
  services[1].faqs[0],
  services[1].faqs[1],
  {
    q: "How does a project start?",
    a: "With a short call about where you are and what you want to achieve. We then review your current site, store or channels and come back with a clear scope, timeline and price, so you know exactly what you will get before work begins.",
  },
  {
    q: "Where are you based and who do you work with?",
    a: "We are based in Mumbai and work with brands anywhere, from founders launching their first store to established companies that have outgrown a template.",
  },
];

export const approach = [
  {
    step: "01",
    title: "Discover",
    body: "We study your brand, customers and competitors, and audit your current site, store and channels.",
  },
  {
    step: "02",
    title: "Design",
    body: "You see the design and the content plan before anything is built, and approve every direction.",
  },
  {
    step: "03",
    title: "Build",
    body: "We engineer the site, store or app and produce the first content, in short cycles you can follow.",
  },
  {
    step: "04",
    title: "Grow",
    body: "We launch, measure and keep improving: better pages convert, better content brings more of the right people.",
  },
];

export const principles = [
  {
    title: "One team to build and grow",
    body: "The people designing your site understand the marketing that will fill it. No hand-offs between a dev shop and an agency.",
  },
  {
    title: "Taste over templates",
    body: "We use AI to move faster, but every design, script and campaign is shaped by people for your brand.",
  },
  {
    title: "Measured against revenue",
    body: "Orders, leads and cost of acquisition. Not likes or impressions on their own.",
  },
  {
    title: "Built to be owned",
    body: "Code, design files, ad accounts and customer data stay yours. We document everything so you are never locked in.",
  },
];

export const labs = [
  {
    name: "Book Shore",
    body: "An online bookstore with contextual AI translation.",
    status: "Coming soon",
  },
  {
    name: "Enterion",
    body: "An AI-powered entertainment platform.",
    status: "In development",
  },
  {
    name: "Service Pure",
    body: "A marketplace for finding and hiring service providers.",
    status: "Concept",
  },
];

export const workCategories = [
  "Websites",
  "Apps & Software",
  "E-commerce",
  "Viral Content",
  "SEO / AEO / GEO",
  "Social Media",
  "Paid Media",
  "Performance Marketing",
];
