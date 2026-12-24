export const showrooms = {
  yoga: {
    name: "Sage & Sun",
    label: "Yoga studio",
    lead: "A little room to breathe.",
    accent: "#224e3c",
    paper: "#f4f4e8",
    face: "Georgia, serif",
    action: "Try the class calendar",
  },
  coaching: {
    name: "Compass",
    label: "Career coaching",
    lead: "Make time for your next move.",
    accent: "#313a88",
    paper: "#f0f3ff",
    face: "inherit",
    action: "Try a private booking",
  },
  artisan: {
    name: "Honeyglow",
    label: "The candle shop",
    lead: "A slower kind of light.",
    accent: "#79391e",
    paper: "#fff2dd",
    face: "Georgia, serif",
    action: "Shop the collection",
  },
  merch: {
    name: "AURORA",
    label: "Print studio",
    lead: "Wear the view.",
    accent: "#202031",
    paper: "#ffe5de",
    face: "inherit",
    action: "Pick a print or tee",
  },
  crypto: {
    name: "0xCanvas",
    label: "Digital editions",
    lead: "Art by the pixel.",
    accent: "#222049",
    paper: "#e4fbff",
    face: "ui-monospace, monospace",
    action: "Preview a digital order",
  },
};
export type Shop = keyof typeof showrooms;
export const shopNames = Object.keys(showrooms) as Shop[];
export type Item = {
  slug: string;
  name: string;
  price: number;
  description: string;
  minutes?: number;
  capacity?: number;
  buffer?: number;
  host?: string;
};
// Sample merchandise and appointment lengths follow the Medusa demo catalog.
export const catalog: Record<Shop, Item[]> = {
  yoga: [
    {
      slug: "beginner-class",
      name: "Beginner Yoga Class (drop-in)",
      description:
        "60-minute beginner-friendly flow. Great if you're new or returning after a break. Mats provided.",
      price: 22,
      minutes: 60,
      capacity: 12,
      buffer: 0,
      host: "Maya",
    },
    {
      slug: "vinyasa-flow",
      name: "Vinyasa Flow Class",
      description:
        "75-minute dynamic flow set to music. Intermediate. Bring your own mat or borrow one of ours.",
      price: 28,
      minutes: 75,
      capacity: 16,
      buffer: 0,
      host: "River",
    },
    {
      slug: "private-session",
      name: "Private 1-on-1 Session",
      description:
        "60-minute private session tailored to your practice. Schedule one-time or as a series.",
      price: 110,
      minutes: 60,
      capacity: 1,
      buffer: 15,
      host: "Maya",
    },
  ],
  coaching: [
    {
      slug: "discovery-call",
      name: "Free Discovery Call (30 min)",
      description:
        "30-minute video call to talk through what you're working on and see if we're a fit. No charge.",
      price: 0,
      minutes: 30,
      capacity: 1,
      buffer: 0,
      host: "Jordan",
    },
    {
      slug: "single-session",
      name: "Single Coaching Session (60 min)",
      description:
        "One 60-minute video session. Best for a specific question or decision.",
      price: 180,
      minutes: 60,
      capacity: 1,
      buffer: 10,
      host: "Jordan",
    },
  ],
  artisan: [
    {
      slug: "beeswax-pillar",
      name: "Beeswax Pillar Candle",
      description:
        "Hand-poured 100% natural beeswax pillar. Burns 45+ hours with a warm honey scent. 3 in. × 6 in.",
      price: 38,
    },
    {
      slug: "sandalwood-soy-candle",
      name: "Sandalwood Soy Candle",
      description:
        "Slow-cured soy candle in a refillable ceramic vessel. Sandalwood and cedar. 8 oz.",
      price: 32,
    },
    {
      slug: "lavender-tea-lights",
      name: "Lavender Tea Light Set (6)",
      description:
        "Six lavender-tinted soy tea lights, each burning ~5 hours. Glass cups included.",
      price: 24,
    },
    {
      slug: "brass-candle-snuffer",
      name: "Hand-Forged Brass Snuffer",
      description:
        "Solid brass candle snuffer with a turned walnut handle. Patinas beautifully over time.",
      price: 48,
    },
  ],
  merch: [
    {
      slug: "mountain-sunset-tee",
      name: "Mountain Sunset Tee",
      description:
        "Mid-weight 100% ringspun cotton, heather grey. Burnt-orange screen print on the chest. Unisex fit.",
      price: 32,
    },
    {
      slug: "vintage-coffee-tee",
      name: "Vintage Espresso Tee",
      description:
        "Cream cotton tee with deep burgundy illustration of a 1960s espresso machine. Unisex fit.",
      price: 32,
    },
    {
      slug: "wave-pattern-hoodie",
      name: "Wave Pattern Hoodie",
      description:
        "Heavyweight navy pullover hoodie with white wave-line print across the front. Fleece lined.",
      price: 68,
    },
    {
      slug: "botanical-poster",
      name: "Botanical Print, Fern Study",
      description:
        "Giclée print on 200gsm matte paper. Sage-green wooden frame included. 11 × 14 in.",
      price: 58,
    },
  ],
  crypto: [
    {
      slug: "pixel-sunrise",
      name: "Pixel Sunrise No. 1",
      description:
        "8-bit mountain sunrise. High-res PNG + signed certificate of authenticity. Limited to 100 prints.",
      price: 45,
    },
    {
      slug: "glitch-portrait",
      name: "RGB Glitch Portrait",
      description:
        "Abstract glitch-art portrait with displaced color channels. PNG + WebP delivery.",
      price: 60,
    },
    {
      slug: "vaporwave-city",
      name: "Vaporwave Skyline",
      description:
        "Twilight vaporwave cityscape, 4K render. PNG + animated MP4 included.",
      price: 35,
    },
    {
      slug: "ascii-forest",
      name: "ASCII Forest",
      description:
        "Terminal-aesthetic forest in monospace green-on-black. SVG + PDF for print.",
      price: 25,
    },
  ],
};
