import { product2Catalog } from "@/config/product2";

export type ProductCategory =
  | "All"
  | "Disposable Vapes"
  | "Pod Systems"
  | "Starter Kits"
  | "Heated Tobacco Kits"
  | "Premium E-Liquids"
  | "Coils & Pods";

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  desktopImageSrc: string;
  mobileImageSrc: string;
  imageAlt: string;
  badgeText: string;
}

export interface NeighborhoodItem {
  name: string;
  eta: string;
  zone: string;
}

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  category: Exclude<ProductCategory, "All">;
  price: string;
  originalPrice?: string;
  numericPrice: number;
  tag: string;
  specs: string;
  flavorHighlight: string;
  description: string;
  imageSrc: string;
}

export interface DeliveryHubHighlight {
  area: string;
  eta: string;
  landmarks: string;
  summary: string;
  verificationNote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "jaipur-express",
    eyebrow: "JAIPUR SAME-DAY EXPRESS DISPATCH",
    title: "Authentic Vapes & Pod Kits Delivered Across Jaipur",
    subtitle:
      "100% genuine QR-verified devices, sealed factory packaging, and rapid 30–60 minute doorstep delivery across Malviya Nagar, C-Scheme, Vaishali Nagar, and Mansarovar.",
    ctaLabel: "Explore Catalog",
    ctaHref: "#products",
    secondaryLabel: "Check Delivery Zones",
    secondaryHref: "#locations",
    desktopImageSrc: "/Jaipur Sunset Vape Showcase.png",
    mobileImageSrc: "/Premium Vaping in Jaipur.png",
    imageAlt: "Vape Shop Jaipur — Sunset Vape Showcase & Same-Day Express Delivery",
    badgeText: "Banner 1",
  },
  {
    id: "verified-brands",
    eyebrow: "SCRATCH & SCAN QR AUTHENTICITY",
    title: "Elf Bar, Lost Mary, Caliburn & Vaporesso In Stock",
    subtitle:
      "Every device carries an official manufacturer scratch-off security hologram so you can verify authenticity on the brand portal before opening.",
    ctaLabel: "View Top Brands",
    ctaHref: "#brands",
    secondaryLabel: "How Verification Works",
    secondaryHref: "#why-us",
    desktopImageSrc: "/Premium Vaping Essentials Showcase.png",
    mobileImageSrc: "/Premium Vaping Essentials Showcase (1).png",
    imageAlt: "Vape Shop Jaipur — Premium Vaping Essentials Showcase",
    badgeText: "Banner 2",
  },
  {
    id: "voopoo-showcase",
    eyebrow: "PLAIN TAMPER-EVIDENT PARCELS",
    title: "Premium VOOPOO & Pod Systems — 100% Discreet Delivery",
    subtitle:
      "Plain unbranded outer packaging with tamper-evident seals and live rider coordination from dispatch to your doorstep in Jaipur.",
    ctaLabel: "Order / Enquire Now",
    ctaHref: "#contact",
    secondaryLabel: "Read FAQs",
    secondaryHref: "#faq",
    desktopImageSrc: "/Premium VOOPOO Vaping Showcase.png",
    mobileImageSrc: "/VOOPOO Premium Vape Showcase.png",
    imageAlt: "Vape Shop Jaipur — Premium VOOPOO Vaping Showcase",
    badgeText: "Banner 3",
  },
];

export const jaipurNeighborhoods: NeighborhoodItem[] = [
  { name: "Malviya Nagar", eta: "25–35m", zone: "South Jaipur" },
  { name: "C-Scheme", eta: "25–35m", zone: "Central Jaipur" },
  { name: "Vaishali Nagar", eta: "30–45m", zone: "West Jaipur" },
  { name: "Mansarovar", eta: "30–45m", zone: "South-West Jaipur" },
  { name: "Raja Park", eta: "25–40m", zone: "East-Central" },
  { name: "MI Road", eta: "25–35m", zone: "Central Jaipur" },
  { name: "Tonk Road", eta: "30–45m", zone: "South Corridor" },
  { name: "Bani Park", eta: "30–45m", zone: "North-Central" },
  { name: "Jagatpura", eta: "35–55m", zone: "South-East" },
  { name: "Sodala", eta: "25–40m", zone: "Central-West" },
  { name: "Civil Lines", eta: "25–35m", zone: "Central Jaipur" },
  { name: "Gopalpura", eta: "25–40m", zone: "South Jaipur" },
  { name: "Jhotwara", eta: "40–60m", zone: "North-West" },
  { name: "Sitapura", eta: "45–60m", zone: "Industrial Hub" },
];

export const catalogProducts: ProductItem[] = [
  {
    id: "iget-move-b50000-blueberry-raspberry-ice",
    name: "IGET Move B50000 Blueberry Raspberry Ice",
    brand: "IGET",
    category: "Disposable Vapes",
    price: "₹2,700",
    numericPrice: 2700,
    tag: "50K Puffs",
    specs: "Up to 50,000 Puffs • USB-C Rechargeable • Mesh Coil",
    flavorHighlight: "Blueberry Raspberry Ice",
    description:
      "Factory-sealed IGET Move B50000 in Blueberry Raspberry Ice with scannable authenticity QR code and same-day discreet Jaipur delivery.",
    imageSrc: "/product/1.png",
  },
  {
    id: "elfbar-ice-king-40k-puffs",
    name: "ELFBAR Ice King 40K Puffs (Blue Razz / Miami Mint)",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: "₹2,500",
    numericPrice: 2500,
    tag: "40K Puffs",
    specs: "Up to 40,000 Puffs • Adjustable Ice Control • USB-C",
    flavorHighlight: "Blue Razz / Miami Mint",
    description:
      "Original ELFBAR Ice King 40K disposable vape featuring adjustable cooling levels and rich Blue Razz / Miami Mint flavor output.",
    imageSrc: "/product/2.png",
  },
  {
    id: "iget-move-b50000-cherry-berry-ice",
    name: "IGET Move B50000 Cherry Berry Ice",
    brand: "IGET",
    category: "Disposable Vapes",
    price: "₹2,700",
    numericPrice: 2700,
    tag: "50K Puffs",
    specs: "Up to 50,000 Puffs • USB-C Rechargeable • Mesh Coil",
    flavorHighlight: "Cherry Berry Ice",
    description:
      "Genuine IGET Move B50000 Cherry Berry Ice delivering bold berry notes with a crisp cooling finish and QR verification.",
    imageSrc: "/product/3.png",
  },
  {
    id: "iget-b5000-blueberry-ice-40k",
    name: "IGET B5000 Blueberry Ice (40K Digital Display)",
    brand: "IGET",
    category: "Disposable Vapes",
    price: "₹2,500",
    numericPrice: 2500,
    tag: "Digital Display",
    specs: "40K Digital Display • Battery & E-Liquid Indicator",
    flavorHighlight: "Blueberry Ice",
    description:
      "IGET B5000 Blueberry Ice equipped with a clear digital display for battery and e-liquid tracking, sealed with manufacturer QR verification.",
    imageSrc: "/product/4.png",
  },
  {
    id: "iget-move-b50000-2in1-strawberry-kiwi-watermelon",
    name: "IGET Move B50000 2-in-1 (Strawberry Kiwi & Watermelon)",
    brand: "IGET",
    category: "Disposable Vapes",
    price: "₹2,700",
    numericPrice: 2700,
    tag: "2-in-1 Dual",
    specs: "50,000 Puffs • Dual Flavor Switch • USB-C",
    flavorHighlight: "Strawberry Kiwi & Watermelon",
    description:
      "Switch effortlessly between Strawberry Kiwi and Watermelon in one IGET Move B50000 2-in-1 device, available for 30–60 min Jaipur dispatch.",
    imageSrc: "/product/5.png",
  },
  {
    id: "elfbar-raya-d1-blue-razz-ice",
    name: "ELFBAR Raya D1 Blue Razz Ice",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: "₹2,000",
    numericPrice: 2000,
    tag: "QR Verified",
    specs: "Compact Ergonomic Body • Mesh Coil • USB-C",
    flavorHighlight: "Blue Razz Ice",
    description:
      "Sleek ELFBAR Raya D1 in Blue Razz Ice offering smooth draw-activated performance and verifiable scratch-off hologram seal.",
    imageSrc: "/product/6.png",
  },
  {
    id: "iget-move-b50000-2in1-original-blue-monster",
    name: "IGET Move B50000 2-in-1 (Original & Blue Monster)",
    brand: "IGET",
    category: "Disposable Vapes",
    price: "₹2,700",
    numericPrice: 2700,
    tag: "2-in-1 Dual",
    specs: "50,000 Puffs • Dual Flavor Switch • USB-C",
    flavorHighlight: "Original & Blue Monster",
    description:
      "Dual-flavor IGET Move B50000 pairing Original and Blue Monster profiles with consistent mesh coil vapor.",
    imageSrc: "/product/7.png",
  },
  {
    id: "iget-b5000-strawberry-raspberry",
    name: "IGET B5000 Strawberry Raspberry",
    brand: "IGET",
    category: "Disposable Vapes",
    price: "₹2,500",
    numericPrice: 2500,
    tag: "QR Verified",
    specs: "High-Capacity Rechargeable • Smooth Mesh Coil",
    flavorHighlight: "Strawberry Raspberry",
    description:
      "Authentic IGET B5000 Strawberry Raspberry combining sweet strawberry and tart raspberry notes in a factory-sealed box.",
    imageSrc: "/product/8.png",
  },
  {
    id: "iqos-iluma-i-prime-heated-tobacco-kit",
    name: "IQOS ILUMA i Prime Heated Tobacco Kit",
    brand: "IQOS",
    category: "Heated Tobacco Kits",
    price: "₹22,500",
    numericPrice: 22500,
    tag: "Flagship Kit",
    specs: "Smartcore Induction • Touch Screen • FlexPuff",
    flavorHighlight: "Flagship Prime Edition",
    description:
      "Premium IQOS ILUMA i Prime heated tobacco device featuring bladeless Smartcore Induction heating, touch screen, and pause mode.",
    imageSrc: "/product/9.png",
  },
  {
    id: "iqos-iluma-i-one-slate-blue-kit",
    name: "IQOS ILUMA i One Slate Blue Kit",
    brand: "IQOS",
    category: "Heated Tobacco Kits",
    price: "₹12,500",
    numericPrice: 12500,
    tag: "All-in-One",
    specs: "All-in-One Pocket Design • 20 Consecutive Uses",
    flavorHighlight: "Slate Blue Finish",
    description:
      "Compact IQOS ILUMA i One Slate Blue all-in-one heated tobacco kit with fast USB-C charging and bladeless induction heating.",
    imageSrc: "/product/10.png",
  },
  {
    id: "elfbar-raya-d3-pro-30k-black-gold",
    name: "ELFBAR Raya D3 Pro 30K Black Gold Edition",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: "₹2,500",
    numericPrice: 2500,
    tag: "30K Pro",
    specs: "Up to 30,000 Puffs • 3 Power Modes • Side Screen",
    flavorHighlight: "Black Gold Edition",
    description:
      "ELFBAR Raya D3 Pro 30K Black Gold Edition with adjustable Lite/Smooth/Turbo modes and digital display.",
    imageSrc: "/product/11.png",
  },
  {
    id: "elfbar-raya-d3-25k-puffs-flavor-showcase",
    name: "ELFBAR Raya D3 25K Puffs Flavor Showcase",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: "₹2,000",
    numericPrice: 2000,
    tag: "25K Puffs",
    specs: "Up to 25,000 Puffs • Dual Mesh • USB-C",
    flavorHighlight: "Assorted Popular Flavors",
    description:
      "Authentic ELFBAR Raya D3 25K Puffs available across multiple fruit and ice flavor profiles with same-day Jaipur delivery.",
    imageSrc: "/product/12.png",
  },
  {
    id: "elfbar-ice-king-40k-fruit-edition",
    name: "ELFBAR Ice King 40K Fruit Edition",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: "₹2,500",
    numericPrice: 2500,
    tag: "40K Puffs",
    specs: "Up to 40,000 Puffs • Adjustable Cooling • USB-C",
    flavorHighlight: "Fruit Edition Series",
    description:
      "ELFBAR Ice King 40K Fruit Edition delivering crisp fruit blends with customizable ice intensity.",
    imageSrc: "/product/13.png",
  },
  {
    id: "elfbar-raya-sobo-40k-puffs-gold-edition",
    name: "ELFBAR Raya Sobo 40K Puffs Gold Edition",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: "₹2,500",
    numericPrice: 2500,
    tag: "40K Gold",
    specs: "Up to 40,000 Puffs • Gold Finish • Smart Display",
    flavorHighlight: "Gold Edition",
    description:
      "ELFBAR Raya Sobo 40K Puffs Gold Edition built for extended longevity, steady flavor delivery, and quick USB-C recharge.",
    imageSrc: "/product/14.png",
  },
  {
    id: "elfbar-ice-king-40k-summer-edition",
    name: "ELFBAR Ice King 40K Summer Edition",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: "₹2,500",
    numericPrice: 2500,
    tag: "40K Puffs",
    specs: "Up to 40,000 Puffs • 5-Level Ice Control",
    flavorHighlight: "Summer Edition",
    description:
      "ELFBAR Ice King 40K Summer Edition featuring refreshing summer blends and multi-level cooling control.",
    imageSrc: "/product/15.png",
  },
  {
    id: "iqos-iluma-i-one-neon-multi-color",
    name: "IQOS ILUMA i One Neon Multi-Color Edition",
    brand: "IQOS",
    category: "Heated Tobacco Kits",
    price: "₹12,500",
    numericPrice: 12500,
    tag: "Limited Color",
    specs: "All-in-One Pocket Design • Smartcore Induction",
    flavorHighlight: "Neon Multi-Color Edition",
    description:
      "Limited Neon Multi-Color Edition of the IQOS ILUMA i One heated tobacco kit with clean bladeless induction technology.",
    imageSrc: "/product/16.png",
  },
  {
    id: "iqos-iluma-i-one-moss-green",
    name: "IQOS ILUMA i One Moss Green Edition",
    brand: "IQOS",
    category: "Heated Tobacco Kits",
    price: "₹12,500",
    numericPrice: 12500,
    tag: "All-in-One",
    specs: "All-in-One Pocket Design • 20 Consecutive Uses",
    flavorHighlight: "Moss Green Edition",
    description:
      "IQOS ILUMA i One Moss Green Edition in a sleek matte finish, delivered in discreet sealed packaging across Jaipur.",
    imageSrc: "/product/17.png",
  },
  {
    id: "pro-tube-60w-refillable-vape-pen-kit",
    name: "Pro Tube 60W Refillable Vape Pen Kit",
    brand: "PRO TUBE",
    category: "Starter Kits",
    price: "₹4,999",
    numericPrice: 4999,
    tag: "60W Kit",
    specs: "60W Variable Output • Refillable Tank • USB-C",
    flavorHighlight: "Refillable Starter Kit",
    description:
      "Durable Pro Tube 60W Refillable Vape Pen Kit designed for both flavor clarity and dense vapor with replaceable mesh coils.",
    imageSrc: "/product/18.png",
  },
  {
    id: "vgod-cubano-black-tobacco-60w-kit",
    name: "VGOD Cubano Black Tobacco 60W Kit + Nic Salt 30ml",
    brand: "VGOD",
    category: "Starter Kits",
    price: "₹3,000",
    numericPrice: 3000,
    tag: "Kit + 30ml",
    specs: "60W Device Kit + VGOD Cubano Black 30ml Nic Salt",
    flavorHighlight: "Cubano Black Tobacco",
    description:
      "Complete combo featuring a 60W refillable kit paired with 30ml VGOD Cubano Black Tobacco nicotine salt e-liquid.",
    imageSrc: "/product/19.png",
  },
  {
    id: "vgod-cubano-black-tobacco-50w-ice-kit",
    name: "VGOD Cubano Black Tobacco 50W Ice Kit + Nic Salt 30ml",
    brand: "VGOD",
    category: "Starter Kits",
    price: "₹3,000",
    numericPrice: 3000,
    tag: "Ice Kit + 30ml",
    specs: "50W Device Kit + VGOD Cubano Ice 30ml Nic Salt",
    flavorHighlight: "Cubano Black Tobacco Ice",
    description:
      "50W starter kit bundled with 30ml VGOD Cubano Black Tobacco Ice nicotine salt for a smooth, cool tobacco draw.",
    imageSrc: "/product/20.png",
  },
  ...product2Catalog,
];

export const deliveryHubHighlights: DeliveryHubHighlight[] = [
  {
    area: "Malviya Nagar & Gaurav Tower",
    eta: "25–35 Mins Express",
    landmarks: "GT Central, World Trade Park, JLN Marg",
    summary:
      "Fastest South Jaipur dispatch route covering all Malviya Nagar sectors, Durgapura, and JLN Marg residential & office blocks.",
    verificationNote: "QR Seal Checked Before Dispatch",
  },
  {
    area: "C-Scheme & MI Road",
    eta: "25–35 Mins Express",
    landmarks: "Statue Circle, Panch Batti, Ashok Nagar",
    summary:
      "Central Jaipur express courier coverage for C-Scheme cafes, corporate offices, and MI Road neighborhoods with plain discreet parcels.",
    verificationNote: "Tamper-Evident Plain Packaging",
  },
  {
    area: "Vaishali Nagar & Queens Road",
    eta: "30–45 Mins Express",
    landmarks: "Amrapali Circle, Chitrakoot, Nirman Nagar",
    summary:
      "Dedicated West Jaipur rider coverage across Vaishali Nagar blocks, Gandhi Path, and adjoining Nirman Nagar & Shyam Nagar.",
    verificationNote: "Live Order Confirmation",
  },
  {
    area: "Mansarovar & Gopalpura",
    eta: "30–45 Mins Express",
    landmarks: "VT Road, New Sanganer Road, Ridhi Sidhi",
    summary:
      "Reliable same-day delivery across Mansarovar sectors, Gopalpura Bypass, and New Sanganer Road.",
    verificationNote: "UPI / Cash on Delivery Options",
  },
  {
    area: "Raja Park & Adarsh Nagar",
    eta: "25–40 Mins Express",
    landmarks: "Gali No. 1–7, Pink Square, Tilak Nagar",
    summary:
      "Rapid East-Central Jaipur delivery covering Raja Park, Tilak Nagar, Janata Colony, and Jawahar Nagar.",
    verificationNote: "100% Original Stock Guarantee",
  },
  {
    area: "Jagatpura & Tonk Road",
    eta: "35–55 Mins Express",
    landmarks: "Mahal Road, Pratap Nagar, Sitapura",
    summary:
      "Extended South-East Jaipur coverage reaching Jagatpura, Pratap Nagar, Haldighati Marg, and Sitapura.",
    verificationNote: "Same-Day Dispatch Support",
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "How fast is vape delivery in Jaipur?",
    answer:
      "Most orders across central and south Jaipur—including Malviya Nagar, C-Scheme, Raja Park, Vaishali Nagar, and Mansarovar—are dispatched for same-day delivery within 30 to 60 minutes depending on traffic and exact pin code.",
  },
  {
    question: "How can I verify that my vape device is 100% authentic?",
    answer:
      "Every disposable vape, pod kit, and e-liquid bottle we supply comes factory-sealed with the manufacturer's scratch-off security sticker and QR code. You can scan the QR code directly on the official brand verification website before use.",
  },
  {
    question: "Is the packaging discreet?",
    answer:
      "Yes. All orders are packed in completely plain, unbranded outer packaging with tamper-evident seals so your privacy is protected at your home, hostel, or workplace.",
  },
  {
    question: "Which brands and product types are available at Vape Shop Jaipur?",
    answer:
      "We stock popular international brands including Elf Bar, Lost Mary, Nasty, iGET, Uwell Caliburn, Vaporesso XROS, Geekvape, VOOPOO, and Pod Salt across disposable vapes, refillable pod systems, starter kits, e-liquids, and replacement coils.",
  },
  {
    question: "Which Jaipur neighborhoods do you cover?",
    answer:
      "We deliver across Malviya Nagar, C-Scheme, Vaishali Nagar, Mansarovar, Raja Park, MI Road, Tonk Road, Bani Park, Civil Lines, Sodala, Gopalpura, Jagatpura, Jhotwara, and Sitapura.",
  },
  {
    question: "How do I place an order or check live stock?",
    answer:
      "Use the WhatsApp order button or the quick inquiry form in the Contact section below. Share the device or flavor you need along with your Jaipur locality, and our team will confirm live stock and dispatch timing immediately.",
  },
];

export const footerData = {
  topBrands: [
    "Elf Bar Disposable Vapes (BC5000)",
    "Lost Mary Turbo Vapes (MT35000)",
    "Uwell Caliburn Pod Kits (G3 Pro)",
    "Vaporesso Pod Systems (XROS 4)",
    "Geekvape Aegis Series (B60 Boost 2)",
    "Nasty Bolt 50K Dual Switch",
    "VOOPOO Argus G2 & Pod Kits",
    "iGET 10000 Puffs Disposable Series",
    "Pod Salt UK Nicotine Salts (30ml)",
  ],
  categories: [
    "High-Puff Disposable Vapes",
    "Refillable Pod Mod Kits & Systems",
    "Nicotine Salt E-Liquids (20mg–50mg)",
    "Original Mesh Replacement Coils",
    "Leak-Proof Refillable Pod Cartridges",
    "Adult Starter Vape Kits",
    "Dual Flavor & Boost Mode Devices",
  ],
  jaipurHubs: [
    "Vape Delivery Malviya Nagar",
    "Vape Shop C-Scheme & MI Road",
    "Vape Delivery Vaishali Nagar",
    "Vape Store Mansarovar & Gopalpura",
    "Vape Shop Raja Park & Tilak Nagar",
    "Same-Day Delivery Tonk Road",
    "Vape Delivery Bani Park & Civil Lines",
    "Vape Delivery Jagatpura & Sitapura",
  ],
  trendingSearches: [
    "Vape Shop Jaipur",
    "Buy Vapes Online Jaipur",
    "Same Day Vape Delivery Jaipur",
    "Elf Bar BC5000 Jaipur",
    "Uwell Caliburn Pod Kit Jaipur",
    "Lost Mary 35000 Puffs Jaipur",
    "Vaporesso XROS Jaipur",
    "Discreet Vape Delivery Rajasthan",
    "Vape Shop Malviya Nagar",
    "Vape Delivery Vaishali Nagar",
    "Authentic E-Liquids Jaipur",
    "100% Genuine Scannable Vapes",
  ],
};
