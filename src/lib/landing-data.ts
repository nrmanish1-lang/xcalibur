import type { LucideIcon } from "lucide-react";
import {
  BadgeCheckIcon,
  CrownIcon,
  FactoryIcon,
  GemIcon,
  Globe2Icon,
  LeafIcon,
  LockKeyholeIcon,
  RocketIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  SparklesIcon,
  TruckIcon,
  UsersIcon,
  ZapIcon,
} from "lucide-react";

export type Feature = {
  title: string;
  description: string;
  eyebrow: string;
  icon: LucideIcon;
  className: string;
};

export const navItems = [
  { label: "Atelier", href: "#features" },
  { label: "Collection", href: "#collection" },
  { label: "Membership", href: "#membership" },
  { label: "Voices", href: "#testimonials" },
];

export const features: Feature[] = [
  {
    title: "Premium Quality",
    description:
      "Heavyweight fleece, custom hardware, reinforced seams, and hand-finished details built for daily wear.",
    eyebrow: "01 / Material Code",
    icon: ShieldCheckIcon,
    className: "lg:col-span-2",
  },
  {
    title: "Limited Drops",
    description:
      "Each release is serialized, time-boxed, and retired after sell-through.",
    eyebrow: "02 / Scarcity Engine",
    icon: SparklesIcon,
    className: "",
  },
  {
    title: "Worldwide Shipping",
    description:
      "Carbon-aware fulfillment, insured transit, and global priority lanes for members.",
    eyebrow: "03 / Global Reach",
    icon: Globe2Icon,
    className: "",
  },
  {
    title: "Exclusive Membership",
    description:
      "Early access, private fittings, invitation-only capsules, and concierge support.",
    eyebrow: "04 / Inner Circle",
    icon: CrownIcon,
    className: "lg:col-span-2",
  },
  {
    title: "Sustainable Materials",
    description:
      "Regenerative cotton, recycled nylon shells, low-impact dye systems, and transparent mills.",
    eyebrow: "05 / Responsible Future",
    icon: LeafIcon,
    className: "lg:col-span-2",
  },
  {
    title: "Futuristic Design Language",
    description:
      "Architectural silhouettes, stealth utility, modular trims, and runway-grade proportion.",
    eyebrow: "06 / Visual System",
    icon: RocketIcon,
    className: "",
  },
];

export const products = [
  {
    name: "Obsidian Shell Parka",
    category: "Outerwear",
    price: "$720",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=85",
    accent: "from-neutral-900 via-black to-zinc-800",
  },
  {
    name: "Monolith Cargo Trouser",
    category: "Utility",
    price: "$390",
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1100&q=85",
    accent: "from-stone-900 via-neutral-950 to-black",
  },
  {
    name: "Arc Light Knit Hoodie",
    category: "Fleece",
    price: "$460",
    image:
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1100&q=85",
    accent: "from-zinc-900 via-black to-neutral-800",
  },
];

export const membershipTiers = [
  {
    name: "Core",
    price: "$12",
    cadence: "monthly",
    description: "Early drop access and private release notes.",
    badge: "Entry",
    icon: ShoppingBagIcon,
    features: ["24-hour early access", "Member-only restocks", "Digital archive"],
  },
  {
    name: "Elite",
    price: "$48",
    cadence: "monthly",
    description: "Priority allocations, concierge sizing, and global perks.",
    badge: "Most Requested",
    icon: BadgeCheckIcon,
    highlighted: true,
    features: [
      "72-hour early access",
      "Concierge fit support",
      "Priority global shipping",
      "Quarterly private capsule",
    ],
  },
  {
    name: "X",
    price: "$180",
    cadence: "monthly",
    description: "The private atelier channel for collectors and collaborators.",
    badge: "Invite",
    icon: LockKeyholeIcon,
    features: ["One-of-one previews", "Runway seating lottery", "Atelier consultations"],
  },
];

export const testimonials = [
  {
    quote:
      "Xcalibur feels engineered, not styled. The pieces carry the restraint of luxury with the posture of the street.",
    name: "Mara Voss",
    role: "Fashion director, NOIR Index",
    initials: "MV",
  },
  {
    quote:
      "The drop system is ruthless in the best way. Every garment arrives like a numbered object from a future archive.",
    name: "Jalen Cross",
    role: "Stylist and image architect",
    initials: "JC",
  },
  {
    quote:
      "It has the software-world precision I want and the silhouette language my clients actually remember.",
    name: "Anae Laurent",
    role: "Luxury retail buyer",
    initials: "AL",
  },
];

export const proofStats = [
  { label: "Waitlist", value: "42K" },
  { label: "Cities", value: "28" },
  { label: "Drop sell-through", value: "11m" },
];

export const processHighlights = [
  { label: "Cut", value: "Atelier grade", icon: FactoryIcon },
  { label: "Finish", value: "Hand inspected", icon: GemIcon },
  { label: "Fulfillment", value: "Insured global", icon: TruckIcon },
  { label: "Community", value: "Private access", icon: UsersIcon },
  { label: "Signal", value: "Future utility", icon: ZapIcon },
];
