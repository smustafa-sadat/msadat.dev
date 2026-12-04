/**
 * Every word on the site lives here. Components only lay it out.
 * Source: docs/BRIEF.md and docs/prototype.html (copy from Mustafa's CV).
 */

export type Link = { href: string; label: string };

export type WorkItem = {
  id: string;
  title: string;
  kind: string;
  description: string;
  /** Optional link appended to the description ("...still live at <link>."). */
  link?: Link;
  tags: string[];
};

export type ExperienceItem = {
  period: string;
  title: string;
  org: string;
  summary: string;
};

export const site = {
  name: "Mustafa Sadat",
  url: "https://msadat.dev",
  domain: "msadat.dev",
  title: "Mustafa Sadat · Remote full-stack engineer",
  description:
    "Mustafa Sadat, a remote full-stack engineer building web and mobile products.",
  email: "hi@msadat.dev",
  /** Label on the email buttons. They open the visitor's mail app addressed to `email`. */
  emailLabel: "Let's talk",
  // Never a city: "Remote" only (Mustafa, 2026-12-04). Shown in the home share image footer.
  location: "Remote",
  // Used for the current Aseel role and JSON-LD jobTitle. Mustafa chose this over the CV's "Full-Stack Developer" (2026-12-04).
  role: "Full-Stack Engineer",
  copyrightYear: 2026,
  // Empty links are hidden, never rendered as placeholders. Also used for JSON-LD sameAs.
  social: {
    github: "https://github.com/mustafa-sadat",
    linkedin: "https://www.linkedin.com/in/mustafasadat/",
  },
};

export const hero = {
  headline: { lead: "Software that", accent: "crosses borders." },
  intro:
    "I'm Mustafa Sadat, a remote full-stack engineer with 5+ years building web and mobile products, from a production iOS marketplace to the aid-delivery systems behind it.",
};

export const services = {
  title: "What I do",
  lede: "Full products, end to end: the screen people touch and the systems underneath it.",
  items: [
    {
      title: "Web applications",
      body: "Production apps and storefronts with React, Next.js and Tailwind. Fast, clean, built to ship.",
    },
    {
      title: "Mobile apps",
      body: "React Native apps live on the App Store, with over-the-air updates that skip the review queue.",
    },
    {
      title: "APIs & backends",
      body: "Custom endpoints, admin dashboards and multi-tenant systems with Node, Express and MongoDB.",
    },
    {
      title: "CMS & commerce",
      body: "WordPress, Webflow and Shopify builds for teams that need a site working yesterday.",
    },
  ],
};

export const work: { title: string; lede: string; items: WorkItem[] } = {
  title: "Selected work",
  lede: "Six things I've built or help build. Open any of them.",
  items: [
    {
      id: "aseel-app",
      title: "Aseel App",
      kind: "Mobile · live on iOS",
      description:
        "A React Native marketplace connecting Afghan artisans and humanitarian aid to the world. Live in production on the App Store, shipping over-the-air updates without waiting on store review.",
      tags: ["React Native", "Redux", "iOS", "OTA updates"],
    },
    {
      id: "aidos",
      title: "AidOS",
      kind: "Multi-tenant platform",
      description:
        "Aseel's Aid Operation System: a multi-tenant platform where organizations run their own aid programmes. I build custom modules across the system and its admin dashboard.",
      tags: ["Node.js", "Express", "Multi-tenancy", "MongoDB"],
    },
    {
      id: "aseelapp-com",
      title: "aseelapp.com",
      kind: "E-commerce",
      description:
        "The web storefront behind the brand: new UI components, API integrations and custom endpoints for a store selling handmade goods to buyers worldwide.",
      tags: ["React", "Next.js", "Tailwind CSS", "Node.js"],
    },
    {
      id: "atalan-app",
      title: "Atalan App",
      kind: "Field operations",
      description:
        "Order-processing and identity tools for delivery agents working in low-connectivity areas. Built for the field, not the office.",
      tags: ["React Native", "Offline-first"],
    },
    {
      id: "easycar",
      title: "EasyCar",
      kind: "Personal project",
      description:
        "A free eCommerce platform where consumers and businesses sell, buy, rent and find cars across categories. A full MERN build, end to end.",
      tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    },
    {
      id: "movielist",
      title: "MovieList",
      kind: "Personal project",
      description:
        "A movie browser built on the IMDb API. One of my earliest React projects, still live at",
      link: { href: "https://movie-list7.netlify.app", label: "movie-list7.netlify.app" },
      tags: ["React", "Context API", "CSS"],
    },
  ],
};

export const experience: { title: string; items: ExperienceItem[] } = {
  title: "Experience",
  items: [
    {
      period: "Jan 2023 – Now",
      title: site.role,
      org: "Aseel · Remote",
      summary:
        "Building across the whole stack: the aseelapp.com storefront, custom API endpoints, admin dashboard modules, the AidOS multi-tenant platform, and the Atalan and Aseel mobile apps in React Native.",
    },
    {
      period: "Jan 2020 – Nov 2021",
      title: "Web Developer",
      org: "LastWeb · Remote",
      summary:
        "Built and maintained custom WordPress and HTML5 sites, handled advanced theme customization with third-party vendors, and pair-programmed across a distributed team.",
    },
    {
      period: "2018 – 2022",
      title: "BSc Computer Science",
      org: "Software Engineering",
      summary:
        "Software engineering, data science, data structures, software quality assurance and networking.",
    },
  ],
};

export const about = {
  title: "About",
  paragraphs: [
    "Five-plus years ago I started building WordPress sites for clients on the other side of the planet. Today I work across a production iOS app, a storefront, and the aid platforms behind them: software used by artisans, aid organizations and delivery agents in some of the hardest places to ship software.",
    "I care about products that actually reach people: fast interfaces, honest copy, systems that keep working when the connection doesn't. Always learning, always shipping.",
  ],
  stack: [
    { label: "Frontend", items: "React, Next.js, React Native, Redux, Tailwind CSS, JavaScript" },
    { label: "Backend", items: "Node.js, Express, MongoDB, Python" },
    { label: "Platforms", items: "WordPress, Webflow, Shopify, Git, Netlify, Heroku" },
    { label: "Languages", items: "English, Dari, Pashto" },
  ],
};

export const writing = {
  title: "Writing",
  lede: "Notes on building and shipping software.",
  empty: "The first post is on its way.",
};

export const contact = {
  title: "Let's build something that ships.",
  lede: "Have a project that needs a safe pair of hands? Send a message and I usually reply within a day.",
  emailLabel: "Email",
  form: {
    name: "Name",
    email: "Email",
    message: "Message",
    messagePlaceholder: "What are you building?",
    submit: "Send message",
    sending: "Sending…",
    sentTitle: "Message sent.",
    sentBody: "Thanks for reaching out. I'll get back to you within a day.",
    sendAnother: "Send another message",
    /** Shown when sending fails. The email address is appended as a link. */
    failed: "That didn't go through. Try again, or email me at",
    errors: {
      nameMissing: "Add your name.",
      nameLong: "Keep your name under 100 characters.",
      emailMissing: "Add your email so I can reply.",
      emailInvalid: "That email doesn't look right.",
      messageMissing: "Write a short message.",
      messageShort: "A few more words, please.",
      messageLong: "That's a bit long. Keep it under 5,000 characters.",
      checkFields: "Check the highlighted fields.",
      tooMany: "That's a few messages in a row. Wait a minute and try again.",
      notConfigured: "The form isn't connected yet.",
    },
  },
};
