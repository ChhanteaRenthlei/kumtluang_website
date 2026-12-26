// Single source of truth for company and product details.
// Edit values here to update the website.

export const site = {
  name: "Kumtluang",
  legalName: "Kumtluang (OPC) Private Limited",
  tagline: "Simple software built for real work.",
  description:
    "Kumtluang (OPC) Private Limited builds useful digital products — including Work Hands, a job platform for construction workers and skilled trades — alongside custom software services.",
  email: "info@kumtluang.in",
  phone: "+91 8527663027",
  address: "T-20, Zuangtui, Tlangnuam (Part), Aizawl 796017, Mizoram, India",
  cin: "U78100MZ2025OPC013776",
  gstin: "15AALCK9843M1ZS",
  duns: "771665308",
  incorporated: "24 June 2025",
  year: new Date().getFullYear(),
};

export const nav = [
  { href: "/#product", id: "product", label: "Product" },
  { href: "/#services", id: "services", label: "Services" },
  { href: "/#about", id: "about", label: "About" },
] as const;

export const product = {
  name: "Work Hands",
  logo: "/images/work-hands-logo.png",
  logoWidth: 752,
  logoHeight: 272,
  tagline:
    "A simple platform where construction workers and skilled trades find jobs — or get hired fast.",
  trades: [
    { name: "Mason", icon: "layers" },
    { name: "Carpenter", icon: "hammer" },
    { name: "Painter", icon: "paintBrush" },
    { name: "Welder", icon: "flame" },
    { name: "Plumber", icon: "wrench" },
    { name: "Electrician", icon: "zap" },
    { name: "Tiler", icon: "grid" },
    { name: "Site Helper", icon: "hardHat" },
  ],
} as const;

export const services = [
  {
    code: "01",
    title: "Software Development",
    text: "Custom web and mobile applications built to be fast, reliable, and easy to maintain.",
  },
  {
    code: "02",
    title: "Digital Presence",
    text: "Calm, responsive websites that present your company clearly on every screen.",
  },
  {
    code: "03",
    title: "Technology Consulting",
    text: "Practical, unbiased guidance to help you choose the right stack and roadmap.",
  },
  {
    code: "04",
    title: "Automation & Data",
    text: "Replace repetitive manual work with clean workflows and clear reporting.",
  },
] as const;

export const inquiryTopics = [
  { id: "product", label: "Work Hands" },
  { id: "project", label: "New Project" },
] as const;
