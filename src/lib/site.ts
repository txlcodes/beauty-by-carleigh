export const site = {
  name: "Beauty By Carleigh",
  shortName: "Beauty By Carleigh",
  // TODO: real phone number needed — no phone was listed on the business's Facebook page
  // (booking is currently DM-only). Placeholder uses a real Waco-area (254) code.
  phone: "(254) 555-0100",
  phoneHref: "tel:+12545550100",
  email: "hello@beautybycarleigh.com", // placeholder — confirm with client
  address: "Waco, TX", // appointment-based stylist, no public storefront address given
  mapsHref: "https://maps.google.com/?q=Waco,+TX",
  hours: "By appointment — DM or call ahead to confirm today's availability",
  tagline: "Licensed cosmetologist in Waco, TX — cuts, color & styling that hold up.",
  serving: "Haircuts, color, balayage & styling for Waco, TX and nearby",
  city: "Waco",
  region: "Central Texas", // broader service region, used in narrative copy
  license: "", // licensed cosmetologist per FB bio — no license # provided, leave blank

  // ── Logo ──────────────────────────────────────────────────────────────
  // "image" = real logo file at /images/logo.png. "wordmark" = CSS text logo
  // (business name + rule lines), used when the client has no vector logo.
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Cuts · Color · Styling",
  },

  // ── Header top strip ─────────────────────────────────────────────────
  headerTag: "Waco's go-to for cuts, color & balayage — book with Carleigh",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "A licensed cosmetologist in Waco, TX offering precision cuts, custom color, balayage and blowout styling — book by DM or call ahead.",
  footerVisitLine: "Appointment-only — DM or call to book",
  footerAreaSuffix: "and the surrounding Waco, TX area.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Ready for a fresh look?",
  ctaHeadingAccent: "Let's get you booked.",
  ctaSub:
    "Send a message or call to check open times — Carleigh will confirm your appointment and get you in the chair.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "scissors" as "droplets" | "paintroller" | "wrench" | "flame" | "scissors",
    greeting: "Hey there! ✨ Welcome to Beauty By Carleigh. What can I help you with?",
    quick: [
      { key: "book", label: "💇‍♀️ Book an appointment" },
      { key: "services", label: "🎨 Cuts, color & styling" },
      { key: "hours", label: "📍 Hours & location" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      book: "Book an appointment",
      services: "Cuts, color & styling",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Great! Briefly, what service are you looking for — a cut, color, balayage, or something else?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Beauty By Carleigh | Hair Salon in Waco, TX",
      description:
        "Beauty By Carleigh is a licensed cosmetologist in Waco, TX offering haircuts, color, balayage, blowouts and styling. Book by DM or call ahead.",
      keywords: [
        "hair salon Waco TX",
        "hair stylist Waco TX",
        "balayage Waco",
        "hair color Waco TX",
        "haircut Waco Texas",
        "blowout Waco TX",
        "licensed cosmetologist Waco",
        "hair salon near me Waco",
      ],
    },
    services: {
      title: "Services | Beauty By Carleigh — Waco, TX Hair Salon",
      description:
        "Haircuts, custom color, balayage, blowouts and treatments from a licensed cosmetologist in Waco, TX. Book with Beauty By Carleigh today.",
    },
    contact: {
      title: "Contact | Beauty By Carleigh — Waco, TX",
      description:
        "Book your appointment with Beauty By Carleigh in Waco, TX — DM, call, or send a message to check open times.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/61575806371419", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Waco,+TX", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Haircut",
  "Color / Balayage",
  "Blowout & Styling",
  "Treatment / Gloss",
  "Special Event Style",
  "Something Else",
];
export const contactFormButtonLabel = "Request an Appointment";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Precision Cuts", icon: "scissors" },
  { label: "Color & Balayage", icon: "palette" },
  { label: "Blowouts & Styling", icon: "sparkles" },
  { label: "Treatments", icon: "droplets" },
];

// "Tired of…" pain points
export const painPoints = [
  "Booking a color appointment and getting a color you didn't ask for",
  "A cut that looks great in the chair, not so great two days later",
  "Waiting weeks for an opening with no easy way to book",
  "A stylist who doesn't listen before picking up the shears",
  "Balayage that grows out patchy instead of soft",
  "Paying salon prices for a rushed, ten-minute blowout",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "scissors",
    title: "Licensed Cosmetologist",
    desc: "Every cut, color and style is done by a licensed professional who takes the time to get it right.",
  },
  {
    icon: "sparkles",
    title: "Color You'll Actually Love",
    desc: "A real consultation before any color goes on — balayage, highlights or a full-color change, matched to you.",
  },
  {
    icon: "award",
    title: "Detail-Focused Cuts",
    desc: "Precision cuts and styling built to hold their shape, not just look good walking out the door.",
  },
  {
    icon: "handshake",
    title: "Local & Easy to Book",
    desc: "A Waco-based stylist, not a big chain — message or call and get real answers about availability.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Licensed cosmetologist for every service",
  "A real consultation before color or cuts begin",
  "Clean, relaxing appointment experience",
  "Easy booking by message or phone",
  "Cuts and color built to last between visits",
];

// Honest trust strip
export const trustBadges = [
  "Licensed Cosmetologist",
  "Consultation Included",
  "Balayage Specialist",
  "Easy DM Booking",
  "Waco, TX Based",
  "Appointment Only",
];

// What We Do (image cards)
export const services = [
  {
    title: "Precision Haircuts",
    desc: "Classic cuts, bobs, layers and shags — tailored to your face shape and how you actually style your hair at home.",
    img: "/images/pipes.jpg",
  },
  {
    title: "Balayage & Hand-Painted Color",
    desc: "Soft, hand-painted highlights that grow out naturally, blended to look sun-kissed instead of stripey.",
    img: "/images/fittings.jpg",
  },
  {
    title: "Full Color & Highlights",
    desc: "All-over color, foil highlights and lowlights, gray blending and root touch-ups matched to the shade you want.",
    img: "/images/repair-plumber.jpg",
  },
  {
    title: "Blowouts & Styling",
    desc: "Smooth, voluminous blowouts and special-occasion styling — ready for a night out or a big event.",
    img: "/images/tools.jpg",
  },
  {
    title: "Layered & Textured Cuts",
    desc: "Shag layers, curtain bangs and textured shapes for hair that moves and holds its style between salon visits.",
    img: "/images/fixtures.jpg",
  },
  {
    title: "Gray Blending & Toning",
    desc: "Soft gray-blending color services and gloss toners that keep color fresh and brassiness in check.",
    img: "/images/faucet.jpg",
  },
];

export const reasons = [
  {
    title: "Licensed & Detail-Focused",
    desc: "A licensed cosmetologist who takes the time to get the cut and color right the first time.",
  },
  {
    title: "Color Consultations, Always",
    desc: "You'll talk through the shade, tone and upkeep before anything goes on — no surprise color.",
  },
  {
    title: "Cuts That Hold Their Shape",
    desc: "Precision cutting built around how you actually wear and style your hair day to day.",
  },
  {
    title: "Local & Easy to Reach",
    desc: "A Waco-based salon chair, not a big chain — DM or call and get a real answer back.",
  },
];

export const steps = [
  {
    title: "Message or Call to Book",
    desc: "Tell us what you're looking for — a cut, color, balayage, or styling for an event.",
  },
  {
    title: "Quick Consultation",
    desc: "We'll talk through the look, the upkeep and timing before your appointment is confirmed.",
  },
  {
    title: "Your Appointment",
    desc: "Relax in the chair while your cut, color or style comes together, step by step.",
  },
  {
    title: "Style Tips to Take Home",
    desc: "Leave with product and styling tips so your color and cut hold up between visits.",
  },
  {
    title: "Rebook When You're Ready",
    desc: "We'll help you plan your next touch-up or color refresh before you even leave the chair.",
  },
];

export const testimonials = [
  {
    name: "Susie B. (placeholder)",
    area: "Waco, TX",
    text: "Such a cute cut! Carleigh really listens to what you want and the color always turns out better than I imagined.",
  },
  {
    name: "Megan R. (placeholder)",
    area: "Hewitt, TX",
    text: "My balayage grew out so soft and natural — no harsh line, no patchiness. Booking by DM is so easy too.",
  },
  {
    name: "Dana T. (placeholder)",
    area: "Woodway, TX",
    text: "Best blowout I've had in Waco. Carleigh took her time and it held up for days. Already booked my next appointment.",
  },
];

export const areas = [
  "Waco",
  "Hewitt",
  "Woodway",
  "Robinson",
  "Bellmead",
  "Lorena",
  "China Spring",
  "McGregor",
  "Lacy Lakeview",
  "Beverly Hills",
];

export const faqs = [
  {
    q: "How do I book an appointment?",
    a: "The easiest way is to send a message on Facebook — DM me to book. You're welcome to call as well and I'll confirm the next available time.",
  },
  {
    q: "Do you offer color consultations?",
    a: "Yes, always. Before any color goes on we'll talk through the shade, the upkeep, and what will actually work with your hair.",
  },
  {
    q: "What's the difference between balayage and traditional highlights?",
    a: "Balayage is hand-painted for a soft, natural grow-out with no harsh line. Foil highlights give a more uniform, brighter result. I can help you pick the right one for your hair and how often you want to touch it up.",
  },
  {
    q: "Do you do cuts without a color service?",
    a: "Of course — precision cuts, trims and styling are all offered on their own, no color required.",
  },
  {
    q: "How far in advance should I book?",
    a: "Appointment times fill up, especially for color services, so it's best to message a week or two ahead when you can. Last-minute openings do happen — just ask.",
  },
  {
    q: "Where are you located?",
    a: "I'm based in Waco, TX and welcome clients from Hewitt, Woodway, Robinson and the surrounding area. Exact appointment details are shared when you book.",
  },
  {
    q: "Do you work with gray hair or gray blending?",
    a: "Yes — gray blending and soft toning services are one of my specialties, along with full color and highlights.",
  },
  {
    q: "What should I bring or do before my appointment?",
    a: "Come with clean, dry hair unless told otherwise, and feel free to bring inspiration photos — they help a lot for color and cut consultations.",
  },
];

export const gallery = [
  { img: "/images/pipes.jpg", title: "Classic bob cut" },
  { img: "/images/whb-truck.jpg", title: "Fresh bob styling" },
  { img: "/images/fittings.jpg", title: "Hand-painted balayage" },
  { img: "/images/repair-plumber.jpg", title: "Warm balayage ombre" },
  { img: "/images/tools.jpg", title: "Layered shag cut" },
  { img: "/images/fixtures.jpg", title: "Blonde balayage waves" },
  { img: "/images/faucet.jpg", title: "Curly color highlights" },
  { img: "/images/commercial.jpg", title: "Soft gray blending" },
];
