export const SITE = {
  name: "The Helping Hand Community",
  shortName: "Helping Hand",
  tagline: "Serve • Support • Build",
  founder: "Hamza Aftab",
  location: "Blue Area, Islamabad, Pakistan",
  phone: "03155-427730",
  phoneTel: "+923155427730",
  email: "Aftabhamza443@gmail.com",
  focus:
    "Community work across Pakistan in clean water, education, healthcare, food support & livelihoods",
  whatsapp: "923155427730",
} as const;

export const GTM_ID = "GTM-WJFCFV79";

export const SOCIAL_LINKS = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/share/1eG7h8i2HG/?mibextid=wwXIfr",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/the_helping_hand_community",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@founderhamzaaftab",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/shorts/w53eKtWfoHc",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/923205466410",
  },
] as const;

export const BANK = {
  bank: "Meezan Bank",
  accountTitle: "HAMZA AFTAB",
  accountNumber: "03090109749663",
  iban: "PK72MEZN0003090109749663",
  branch: "G-9 Markaz, Islamabad",
} as const;

export const DONATION_AMOUNTS = [500, 1000, 2500, 5000, 10000] as const;

export const PROJECTS = [
  {
    id: "wash",
    title: "WASH Projects",
    short: "Clean water & sanitation",
    description:
      "Building and repairing clean water sources, hand pumps, and sanitation facilities so families across Pakistan have safe water every day.",
    imageKey: "wash",
  },
  {
    id: "orphan-education",
    title: "Orphan Education",
    short: "School fees, books & support",
    description:
      "Sponsoring school fees, uniforms, books, and tutoring so orphaned children can stay in school and build a brighter future.",
    imageKey: "education",
  },
  {
    id: "medical-camps",
    title: "Medical Camps",
    short: "Free healthcare outreach",
    description:
      "Organizing free medical camps with check-ups, medicines, and referrals for underserved communities who lack access to clinics.",
    imageKey: "medical",
  },
  {
    id: "food-support",
    title: "Food Support",
    short: "Ration packs & meals",
    description:
      "Distributing monthly ration packs and hot meals to families facing food insecurity, especially during Ramadan and winter.",
    imageKey: "food",
  },
  {
    id: "orphan-care",
    title: "Orphan Care & Gifts",
    short: "Care packages & celebrations",
    description:
      "Providing clothing, gifts, and care packages for orphans — bringing dignity and joy on Eid and throughout the year.",
    imageKey: "care",
  },
  {
    id: "livelihood",
    title: "Community Livelihood",
    short: "Skills & small enterprise",
    description:
      "Supporting skills training and small livelihood setups so families can earn with dignity and become self-reliant.",
    imageKey: "livelihood",
  },
] as const;

export type ProjectId = (typeof PROJECTS)[number]["id"];

export const VOLUNTEER_ACTIVITIES = [
  "Food distribution",
  "Medical camp support",
  "Education / tutoring",
  "Fundraising",
  "Event organization",
  "Social media / outreach",
  "Field visits",
  "Other",
] as const;

export const VOLUNTEER_STATUSES = ["Student", "Working", "Other"] as const;

export const CONTACT_SUBJECTS = [
  "General inquiry",
  "Donation question",
  "Volunteer",
  "Partnership",
  "Other",
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/donate", label: "Donate" },
  { href: "/contact", label: "Contact" },
] as const;
