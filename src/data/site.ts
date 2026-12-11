/*
  The site's pages, menu and projects in one place.
  Sitemap and decisions: .stitch/SITE.md. Words: the built pages in src/pages/.
*/

/** Every page address on the site. Addresses end in a slash. */
export const address = {
  home: "/",
  about: "/about/",
  openTools: "/open-tools/",
  product: "/product/",
  research: "/research/",
  blog: "/blog/",
  contact: "/contact/",
  /** Where the form service sends a visitor once a message is sent. In no menu. */
  contactSent: "/contact/sent/",
  privacy: "/privacy/",
  evidence: "/product/evidence/",
} as const;

/** Addresses on other sites. */
export const outside = {
  github: "https://github.com/KindTechUK",
  /** The contributing guide shared by every Kindtech repository. */
  contributing: "https://github.com/KindTechUK/.github/blob/main/CONTRIBUTING.md",
  /** How to report a security or privacy problem privately. Shared by every Kindtech repository. */
  security: "https://github.com/KindTechUK/.github/blob/main/SECURITY.md",
  dataKindUk: "https://www.datakind.org.uk/",
  /** The UK open data package: its docs and its code. */
  ukOpenData: {
    docs: "https://kindtechuk.github.io/uk-open-data/",
    code: "https://github.com/KindTechUK/uk-open-data",
    guide: "https://kindtechuk.github.io/uk-open-data/api/",
    caseStudies: "https://kindtechuk.github.io/uk-open-data/case-studies/",
    addDataSource: "https://kindtechuk.github.io/uk-open-data/contribute/add-a-data-source/",
    addAnalysis: "https://kindtechuk.github.io/uk-open-data/contribute/add-an-analysis/",
  },
  /** Analects: its docs and its code. */
  analects: {
    docs: "https://kindtechuk.github.io/analects/",
    code: "https://github.com/KindTechUK/analects",
    firstRun: "https://kindtechuk.github.io/analects/getting-started/first-research-run/",
    examples: "https://github.com/KindTechUK/analects/tree/main/examples",
    contributing: "https://github.com/KindTechUK/analects/blob/main/CONTRIBUTING.md",
    withAssistant: "https://kindtechuk.github.io/analects/guides/research-with-an-agent/",
  },
  /** open-foi: its code, and the charity that runs the service it searches. */
  openFoi: {
    code: "https://github.com/KindTechUK/open-foi",
    howTo: "https://github.com/KindTechUK/open-foi#quick-start",
    issues: "https://github.com/KindTechUK/open-foi/issues",
    mySociety: "https://www.mysociety.org/",
  },
  /** The skills for AI assistants, and the plugins that package them: one repository. */
  plugins: {
    code: "https://github.com/KindTechUK/plugins",
  },
  /** Folio: its docs, its downloads and its code. */
  folio: {
    docs: "https://kindtechuk.github.io/folio/",
    install: "https://kindtechuk.github.io/folio/install/",
    privacy: "https://kindtechuk.github.io/folio/privacy-security/",
    downloads: "https://github.com/KindTechUK/folio/releases/latest",
    code: "https://github.com/KindTechUK/folio",
    contributing: "https://github.com/KindTechUK/folio/blob/main/CONTRIBUTING.md",
  },
  /** Charity AI use cases: the list, and how to add an example to it. */
  useCases: {
    list: "https://github.com/KindTechUK/awesome-charity-ai-use-cases",
    contributing: "https://github.com/KindTechUK/awesome-charity-ai-use-cases/blob/main/CONTRIBUTING.md",
  },
} as const;

/**
  The contact form. GitHub Pages cannot receive a form, so Forminit takes the message and
  passes it on by email (the owner, 8 December 2026). The page loads nothing from Forminit:
  the form posts straight to it.
*/
export const contactForm = {
  /**
    The form's id, from the owner's Forminit account (11 December 2026). It is not a secret: it shows in the page.
    If it is ever empty the form cannot send, and the page says so.
  */
  id: "tnol643uucy",
  /** The names Forminit expects for the boxes. A name it does not know makes it turn the whole message away. */
  boxes: {
    name: "fi-sender-fullName",
    email: "fi-sender-email",
    organisation: "fi-sender-company",
    message: "fi-text-message",
    /** The spam trap: a box no person sees. Forminit puts a message that fills it into the Spam folder. */
    trap: "_gotcha",
  },
} as const;

/** Where the form posts to, once it has its id. */
export const contactFormAction: string | undefined = contactForm.id ? `https://forminit.com/f/${contactForm.id}` : undefined;

/**
  The top menu, in order. Every item is a plain link: Contact is not a button (the owner, 11 December 2026).
  Blog joins when the first post exists, after Research.
*/
export const menu = [
  { label: "About", href: address.about },
  { label: "Open tools", href: address.openTools },
  { label: "Product", href: address.product },
  { label: "Research", href: address.research },
  { label: "Contact", href: address.contact },
] as const;

export const footerLinks = [
  { label: "About", href: address.about },
  { label: "Open tools", href: address.openTools },
  { label: "Product", href: address.product },
  { label: "Research", href: address.research },
  { label: "Contact", href: address.contact },
  { label: "GitHub", href: outside.github },
  { label: "Privacy notice", href: address.privacy },
] as const;

/** Say what is live: DESIGN.md rule 8. */
export type Status = "Use it today" | "Early version" | "Opening soon" | "For people who code";

export type GroupId = "open-tools" | "product" | "research";
/** Which of the three accent colours in tokens.css a group uses. */
export type Accent = 1 | 2 | 3;

export interface Group {
  id: GroupId;
  name: string;
  sentence: string;
  linkLabel: string;
  href: string;
  accent: Accent;
}

export interface Project {
  id: string;
  group: GroupId;
  name: string;
  status: Status;
  sentence: string;
  /** The project's own page on this site. */
  href: string;
  /** A tile links to the page only once the page is built. */
  built: boolean;
}

export const groups: Group[] = [
  {
    id: "open-tools",
    name: "Open tools",
    sentence: "Open source tools for charities and civil society to use, read and build on.",
    linkLabel: "See the open tools",
    href: address.openTools,
    accent: 1,
  },
  {
    id: "product",
    name: "Product",
    sentence: "Products that fit how the third sector works. No code needed.",
    linkLabel: "See the products",
    href: address.product,
    accent: 2,
  },
  {
    id: "research",
    name: "Research",
    sentence: "Research where AI meets social problems, shared as we go.",
    linkLabel: "See the research",
    href: address.research,
    accent: 3,
  },
];

/** Everything Kindtech makes. Keep in step with profile/README.md in KindTechUK/.github. */
export const projects: Project[] = [
  {
    id: "uk-open-data",
    group: "open-tools",
    name: "UK open data package",
    status: "Use it today",
    sentence:
      "Boundaries, official statistics, postcodes and deprivation indices for all four nations, in one Python package.",
    href: "/open-tools/uk-open-data/",
    built: true,
  },
  {
    id: "analects",
    group: "open-tools",
    name: "Analects",
    status: "Early version",
    sentence: "A research tool that keeps a source for every fact it records.",
    href: "/open-tools/analects/",
    built: true,
  },
  {
    id: "skills",
    group: "open-tools",
    name: "Skills for AI assistants",
    status: "Early version",
    sentence: "UK charity know-how and UK open data for the assistant you already use.",
    href: "/open-tools/skills/",
    built: false,
  },
  {
    id: "open-foi",
    group: "open-tools",
    name: "open-foi",
    status: "Use it today",
    sentence: "Search Freedom of Information requests from the command line.",
    href: "/open-tools/open-foi/",
    built: true,
  },
  {
    id: "evidence",
    group: "product",
    name: "Kindtech Evidence",
    status: "Opening soon",
    sentence: "Ready-made analyses that show where you reach people, and where you don't.",
    href: address.evidence,
    built: true,
  },
  {
    id: "folio",
    group: "product",
    name: "Folio",
    status: "Early version",
    sentence: "Transcription that runs entirely on your own computer.",
    href: "/product/folio/",
    built: true,
  },
  {
    id: "plugins",
    group: "product",
    name: "Plugins for AI assistants",
    status: "Early version",
    sentence: "Our skills, packaged to add to an assistant in one step.",
    href: "/product/plugins/",
    built: false,
  },
  {
    id: "charity-ai-use-cases",
    group: "research",
    name: "Charity AI use cases",
    status: "Use it today",
    sentence: "Real examples of charities using AI, and what they learned.",
    href: "/research/charity-ai-use-cases/",
    built: true,
  },
];

export function projectsIn(group: GroupId): Project[] {
  return projects.filter((project) => project.group === group);
}

export function projectById(id: string): Project {
  const project = projects.find((item) => item.id === id);
  if (!project) throw new Error(`No project with the id "${id}" in src/data/site.ts`);
  return project;
}
