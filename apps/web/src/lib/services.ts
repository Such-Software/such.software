// Single source of truth for the Services pillars + the real products behind each.
// Consumed by the /services hub, the /services/[pillar] subpages, the home "What We Do"
// preview, the /crypto page and the sitemap, so the pillars can never drift between those
// surfaces.
//
// Three pillars are the client work: commerce, custom apps, and crypto & payments. Education
// is real and stays on the site, but it is a specialty beside the studio's main work, so it is
// marked `secondary` and every surface lists it after the three.

export type Pillar = {
  slug: "commerce" | "games" | "crypto" | "education";
  label: string; // short nav label
  accent: string; // tailwind colour stem, e.g. "blue"
  title: string; // on-page H1 / section heading
  lead: string; // the pillar's paragraph
  // Per-subpage SEO. Kept distinct so each /services/<slug> ranks for its own terms.
  metaTitle: string;
  metaDescription: string;
  // One line for the hub card, tighter than the lead.
  card: string;
  /** A pillar with a page of its own outside /services/<slug>. Cards link here instead. */
  href?: string;
  /** A specialty beside the main client work: listed after the primary pillars, never among them. */
  secondary?: boolean;
};

export const pillars: Pillar[] = [
  {
    slug: "commerce",
    label: "Commerce & Web",
    accent: "blue",
    title: "Commerce & custom web",
    lead: "Proprietary, headless commerce and web apps that you own, built to your business logic instead of a template's limits. Often on revenue share: we build, host, and run it, and earn a share once you are live.",
    card: "Headless commerce and custom web apps you own, often on revenue share.",
    metaTitle: "Custom E-Commerce & Web App Development | Such Software",
    metaDescription:
      "Headless, proprietary commerce and web apps built to your business logic on Medusa and Next.js, hosted on our infrastructure, often on a revenue-share partnership. Kennett Square, PA.",
  },
  {
    slug: "games",
    label: "Custom Apps",
    accent: "purple",
    title: "Custom app development",
    lead: "Web and mobile apps built to spec, with accessibility engineered in from the first commit: semantic markup, keyboard paths, and automated audits against WCAG 2.2 AA. We ship our own catalog on the same stack, so what we build for you runs on tooling we use every day. Five of our apps run in the browser, on iOS, and on Android, behind one shared account.",
    card: "Web and mobile apps built to spec, accessible by construction. We ship our own on the same stack.",
    metaTitle: "Custom Web & Mobile App Development, Accessible by Design | Such Software",
    metaDescription:
      "Custom web and mobile app development from a studio that ships its own: cross-platform apps for the browser, iOS, and Android on Godot, Flutter, and Next.js, engineered to WCAG 2.2 AA. Kennett Square, PA.",
  },
  {
    slug: "crypto",
    label: "Crypto & Payments",
    accent: "cyan",
    title: "Crypto & payments",
    lead: "Payment and cryptocurrency software. The client, a licensed processor, or the user's own wallet holds the funds. We never take custody.",
    card: "Payments and cryptocurrency integration. We never take custody of funds.",
    href: "/crypto",
    metaTitle: "Crypto & Payments Integration Software (Non-Custodial) | Such Software",
    metaDescription:
      "Non-custodial payments and cryptocurrency software: Stripe and multi-processor integration, Monero and on-chain checkout, in production since 2014. The processor or wallet holds the funds. Kennett Square, PA.",
  },
  {
    slug: "education",
    label: "Education & Science",
    accent: "amber",
    secondary: true,
    title: "Education & science",
    lead: "Education and edutainment: learning-through-play games that make real subjects stick, from math and vocabulary to nutrition and cyber-safety, plus teaching, training, and speaking for schools, teams, and conferences. Our deep specialty is radiation science, PhD-led from years at a national lab: Monte Carlo methods with GEANT4, shielding, and detector physics. We publish our methods open-source.",
    card: "Edutainment games and teaching that make real subjects stick, with a PhD specialty in radiation science.",
    metaTitle: "Education & Edutainment Games, Radiation-Science Training | Such Software",
    metaDescription:
      "Education and edutainment from a Kennett Square, PA studio: games that teach science, math, vocabulary, nutrition, and cyber-safety through play, plus teaching, training, and speaking. Deep specialty in radiation science, PhD-led with a Lawrence Livermore background: Monte Carlo methods with GEANT4, shielding and detector physics, open-source labs.",
  },
];

export function pillarBySlug(slug: string): Pillar | undefined {
  return pillars.find((p) => p.slug === slug);
}

/** Where a pillar's card leads: its own page when it has one, its /services subpage otherwise. */
export function pillarHref(p: Pillar): string {
  return p.href ?? `/services/${p.slug}`;
}

/** The client work, in the order every surface lists it. */
export const primaryPillars = pillars.filter((p) => !p.secondary);
export const secondaryPillars = pillars.filter((p) => p.secondary);
/** The pillars rendered at /services/<slug>. A pillar with its own `href` is not one of them. */
export const subpagePillars = pillars.filter((p) => !p.href);

// ---- Proof items (real products behind each pillar) ---------------------

export type Proof = {
  title: string;
  blurb: string;
  img?: string; // /images/products/*
  href?: string; // internal detail page or external
  tag?: string; // status pill
};

const commerceProof: Proof[] = [
  { title: "Webshops", blurb: "Our multi-tenant commerce platform: fully-themed storefronts, print-on-demand, non-custodial crypto checkout, and automated tax, on revenue share.", img: "/images/products/occupy-wallets.png", href: "/products/webshops", tag: "Flagship" },
  { title: "Custom builds", blurb: "Real-time web apps, multiplayer experiences, and live dashboards on Next.js, Socket.io, and WebRTC.", img: "/images/products/custom-websites.svg", href: "/products/custom-websites", tag: "Live" },
  { title: "Grin BTCPay plugin", img: "/images/products/grin.svg", href: "https://github.com/Such-Software/btcpayserver-grin-plugin", blurb: "An open-source BTCPay Server plugin we built to accept Grin (Mimblewimble) payments, including auto-Tor invoice exchange.", tag: "Open source" },
  { title: "Evaluetron", blurb: "A self-hostable AI-compute platform: one core that runs a personal image bot or a paid multi-customer service, with an append-only credit ledger and pricing built in.", tag: "Building" },
];

const gamesProof: Proof[] = [
  { title: "SuChoice", blurb: "A decision arcade: flip a coin, spin a wheel, roll real dice, or snap a menu and let it pick. Plays in the browser, on iOS and Android.", img: "/images/products/suchoice.png", href: "/products/suchoice", tag: "Live" },
  { title: "Vegan IQ", blurb: "1,000+ sourced plant-based trivia questions across 8 categories, with a daily challenge. Plays in the browser, on iOS and Android.", img: "/images/products/vegan-iq.png", href: "/products/vegan-iq", tag: "Live" },
  { title: "Bloomword", blurb: "A daily word game where every word you find grows a living 3D typographic tree. Plays in the browser, on iOS, Android, and desktop.", img: "/images/products/bloomword.png", href: "/products/bloomword", tag: "Live" },
  { title: "Bauhaus Echo", blurb: "A visual memory puzzle game inspired by Bauhaus design. Plays in the browser, on iOS, Android, and desktop.", img: "/images/products/bauhaus-echo.png", href: "/products/bauhaus-echo", tag: "Live" },
  { title: "Such Moon Launch", blurb: "A pixel rocket-landing arcade with 11 levels and tilt-to-steer. Plays in the browser, on iOS and Android.", img: "/images/products/such-moon-launch.png", href: "/products/such-moon-launch", tag: "Live" },
  { title: "Custom builds", blurb: "Real-time web apps, multiplayer experiences, and live dashboards on Next.js, Socket.io, and WebRTC.", img: "/images/products/custom-websites.svg", href: "/products/custom-websites", tag: "Live" },
];

// Barns/nuclear/radiation.space/Numchangers are the science + math anchors; Zero-Day Defender,
// Bloomword, and Vegan IQ are the edutainment titles (Bloomword + Vegan IQ are cross-listed from
// Games & Apps: they are genuinely both a game we ship AND a game that teaches).
// radiation.space's blurb is taken from its own home page and wiki, not written fresh.
const educationProof: Proof[] = [
  { title: "Barns & Neutrons", blurb: "A cozy exploration-puzzle game across the real Chart of Nuclides: capture neutrons, coax decays, and learn honest nuclear physics. Try the beam bench and sign up for early access.", img: "/images/products/barns-and-neutrons.svg", href: "/products/barns-and-neutrons", tag: "Building" },
  { title: "Nuclear consulting & training", blurb: "PhD-led radiation-science teaching: Monte Carlo methods with GEANT4, shielding and dose fundamentals, detector physics, and open-source labs.", href: "https://jwinterm.github.io/geant4-radiation-labs/", tag: "Service" },
  { title: "radiation.space", blurb: "Space radiation in 3D: the particles and photons of space from the heliosphere down to low Earth orbit, with spectra, shielding, and dose at any point, and every number traced to a paper, a standard, or a dataset. Built for learning and early trade studies; MIT-licensed.", href: "https://radiation.space", tag: "Live" },
  { title: "Numchangers", blurb: "A kids math game (ages 5-8) where numbers morph into dots, shapes, and 3D characters, so arithmetic becomes a visible action instead of a quiz. Godot, mobile-first.", tag: "Early" },
  { title: "Zero-Day Defender", blurb: "A cybersecurity edutainment game: learn how real attacks and defenses work by playing through them, from phishing and passwords to zero-days.", tag: "Coming soon" },
  { title: "Bloomword", blurb: "Vocabulary as play: a daily word game where every word you find grows a living 3D typographic tree. Free in the browser, on iOS and Android.", img: "/images/products/bloomword.png", href: "/products/bloomword", tag: "Live" },
  { title: "Vegan IQ", blurb: "Nutrition and food knowledge as a daily habit: 1,000+ plant-based trivia questions across 8 categories, with a daily challenge and weekly quiz. Free in the browser, on iOS and Android.", img: "/images/products/vegan-iq.png", href: "/products/vegan-iq", tag: "Live" },
];

export function proofFor(slug: string): Proof[] {
  if (slug === "commerce") return commerceProof;
  if (slug === "games") return gamesProof;
  return educationProof;
}

// ---- FAQ, tagged by pillar so each subpage shows the relevant ones -------

export type Faq = { q: string; a: string; pillars: Pillar["slug"][] };

export const faqs: Faq[] = [
  { q: "What does Such Software build?", a: "Three things: commerce and hosting on revenue share, custom web and mobile apps with accessibility engineered in, and cryptocurrency and payments integration (software only, never custody). We ship our own apps and wallets on the same stack. Our founder also teaches radiation science, which has its own page.", pillars: ["commerce", "games", "crypto", "education"] },
  { q: "Do you take revenue-share work?", a: "Yes. For a limited number of partners we build and operate products (such as webshops) for a share of revenue instead of a large upfront fee, so our incentives line up with yours.", pillars: ["commerce"] },
  { q: "Do you build for accessibility?", a: "Yes. We engineer front-ends to meet WCAG 2.2 AA and audit against it, alongside Core Web Vitals, as part of every project.", pillars: ["commerce", "games"] },
  { q: "Do you offer nuclear and radiation education?", a: "Yes. Our founder holds a PhD in radiation-detector materials and spent six years at Lawrence Livermore National Laboratory, plus shielding and spent-fuel work at Holtec. We teach radiation-science fundamentals and Monte Carlo methods, run GEANT4 training, and speak on these topics. Our GEANT4 radiation labs are published open-source (MIT / CC-BY). This is education and published methods.", pillars: ["education"] },
  { q: "Do you ever hold customer funds?", a: "No. The client, a licensed processor, or the user's own wallet holds the funds. We write the software and never take custody.", pillars: ["crypto"] },
  { q: "Where are you based?", a: "We are a software studio in Kennett Square, Pennsylvania, working with clients remotely across the US and beyond.", pillars: ["commerce", "games", "crypto", "education"] },
  { q: "How does a project start?", a: "Reach out through the contact form with what you need. We scope it, propose an approach, and from there it can run as a fixed project or a performance-based revenue-share partnership.", pillars: ["commerce", "crypto"] },
];

// ---- Shared colour maps (literal strings so Tailwind's JIT keeps them) ---

export const borderL: Record<string, string> = {
  blue: "border-l-blue-500",
  purple: "border-l-purple-500",
  cyan: "border-l-cyan-500",
  amber: "border-l-amber-500",
};
export const chipAccent: Record<string, string> = {
  blue: "bg-blue-500/15 text-blue-800 dark:text-blue-300",
  purple: "bg-purple-500/15 text-purple-800 dark:text-purple-300",
  cyan: "bg-cyan-500/15 text-cyan-800 dark:text-cyan-300",
  amber: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
};
export const hoverBorder: Record<string, string> = {
  blue: "hover:border-blue-500/30",
  purple: "hover:border-purple-500/30",
  cyan: "hover:border-cyan-500/30",
  amber: "hover:border-amber-500/30",
};
export const tagStyle: Record<string, string> = {
  Flagship: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300",
  Live: "bg-green-500/15 text-green-800 dark:text-green-300",
  Service: "bg-sky-500/15 text-sky-800 dark:text-sky-300",
  "Open source": "bg-indigo-500/15 text-indigo-800 dark:text-indigo-300",
  Beta: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  Building: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  Early: "bg-fuchsia-500/15 text-fuchsia-800 dark:text-fuchsia-300",
  "Coming soon": "bg-fuchsia-500/15 text-fuchsia-800 dark:text-fuchsia-300",
};
