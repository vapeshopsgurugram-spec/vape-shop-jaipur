export interface JaipurLocationHub {
  id: string;
  name: string;
  eta: string;
  hubLabel: string;
  description: string;
  pincodes: string[];
  keyAreas: string;
}

export type BlogCategory =
  | "All"
  | "Buying Guides"
  | "Device Reviews"
  | "Jaipur Delivery"
  | "E-Liquids";

export interface BlogPost {
  id: string;
  date: string;
  readTime: string;
  category: Exclude<BlogCategory, "All">;
  title: string;
  excerpt: string;
  highlights: string[];
}

export const jaipurLocationHubs: JaipurLocationHub[] = [
  {
    id: "malviya-nagar",
    name: "Malviya Nagar",
    eta: "25–35 Minutes",
    hubLabel: "Malviya Nagar & GT Express Corridor",
    description:
      "Fastest South Jaipur dispatch route for Malviya Nagar sectors, JLN Marg, and Durgapura with QR-verified factory-sealed stock.",
    pincodes: ["302017", "302018"],
    keyAreas: "Gaurav Tower, World Trade Park, Sector 1–14, Durgapura, JLN Marg",
  },
  {
    id: "c-scheme",
    name: "C-Scheme",
    eta: "25–35 Minutes",
    hubLabel: "C-Scheme & Ashok Nagar Dispatch Line",
    description:
      "Central Jaipur same-day delivery covering C-Scheme offices, residences, and cafes in plain tamper-evident packaging.",
    pincodes: ["302001", "302005"],
    keyAreas: "Statue Circle, Ahinsa Circle, Bhagwan Das Road, Prithviraj Road, Ashok Nagar",
  },
  {
    id: "vaishali-nagar",
    name: "Vaishali Nagar",
    eta: "30–45 Minutes",
    hubLabel: "Vaishali Nagar & Queens Road Hub",
    description:
      "Dedicated West Jaipur rider coverage for Vaishali Nagar blocks, Amrapali Circle, and adjoining Chitrakoot & Nirman Nagar.",
    pincodes: ["302021", "302019"],
    keyAreas: "Amrapali Circle, Queens Road, Gandhi Path, Chitrakoot, Nirman Nagar",
  },
  {
    id: "mansarovar",
    name: "Mansarovar",
    eta: "30–45 Minutes",
    hubLabel: "Mansarovar & New Sanganer Road Hub",
    description:
      "Reliable express delivery across Mansarovar sectors, VT Road, and Gopalpura Bypass with live WhatsApp dispatch updates.",
    pincodes: ["302020", "302018"],
    keyAreas: "VT Road, Agarwal Farm, Shipra Path, New Sanganer Road, Ridhi Sidhi",
  },
  {
    id: "raja-park",
    name: "Raja Park",
    eta: "25–40 Minutes",
    hubLabel: "Raja Park & Adarsh Nagar Corridor",
    description:
      "Rapid East-Central Jaipur delivery for Raja Park lanes, Tilak Nagar, and Jawahar Nagar with 100% genuine QR-sealed stock.",
    pincodes: ["302004"],
    keyAreas: "Gali No. 1–7, Pink Square, Adarsh Nagar, Tilak Nagar, Jawahar Nagar",
  },
  {
    id: "mi-road-bani-park",
    name: "MI Road & Bani Park",
    eta: "30–45 Minutes",
    hubLabel: "Central & North-Central Jaipur Hub",
    description:
      "Same-day courier coverage across MI Road, Civil Lines, Sodala, and Bani Park residential & commercial zones.",
    pincodes: ["302001", "302016", "302006"],
    keyAreas: "Panch Batti, MI Road, Bani Park, Civil Lines, Ajmer Road, Sodala",
  },
  {
    id: "jagatpura",
    name: "Jagatpura",
    eta: "35–55 Minutes",
    hubLabel: "Jagatpura & Mahal Road Corridor",
    description:
      "Extended South-East Jaipur delivery reaching Jagatpura, Mahal Road, and Pratap Nagar with discreet sealed parcels.",
    pincodes: ["302017", "302025", "302033"],
    keyAreas: "Mahal Road, Akshay Patra, CBI Phatak, Pratap Nagar, Ramnagariya",
  },
  {
    id: "tonk-road-sitapura",
    name: "Tonk Road & Sitapura",
    eta: "35–60 Minutes",
    hubLabel: "Tonk Road South Corridor",
    description:
      "Consistent same-day dispatch along Tonk Road, Gopalpura, Sanganer, and Sitapura Industrial Area.",
    pincodes: ["302015", "302022", "302029"],
    keyAreas: "Gopalpura Mode, Tonk Phatak, Sanganer, Haldighati Marg, Sitapura",
  },
  {
    id: "jhotwara",
    name: "Jhotwara & Vidyadhar Nagar",
    eta: "40–60 Minutes",
    hubLabel: "North-West Jaipur Express Line",
    description:
      "Coverage across Jhotwara, Vidyadhar Nagar, and Ambabari with verified authentic pod systems and disposables.",
    pincodes: ["302012", "302039", "302023"],
    keyAreas: "Kalwar Road, Vidyadhar Nagar, Ambabari, Khatipura, Jhotwara",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "best-disposable-vape-jaipur-2026",
    date: "10 March 2026",
    readTime: "6 min read",
    category: "Buying Guides",
    title: "Best Disposable Vape in Jaipur (2026 Buyer's Guide)",
    excerpt:
      "Comparing popular authentic disposable vapes available in Jaipur by puff capacity, coil technology, USB-C rechargeability, and flavor consistency—including Elf Bar, Lost Mary, Nasty Bolt, and iGET.",
    highlights: [
      "Always check the scratch-off security hologram and scan the QR code on the official brand verification page.",
      "High-puff USB-C rechargeable devices (such as 5000–50000 puff models) maintain steady output until the e-liquid is finished.",
      "Mesh coil architecture delivers cleaner flavor separation and reduces dry hits compared to older wire coils.",
    ],
  },
  {
    id: "same-day-vape-delivery-jaipur-guide",
    date: "15 March 2026",
    readTime: "5 min read",
    category: "Jaipur Delivery",
    title: "How Same-Day Express Vape Delivery Works Across Jaipur",
    excerpt:
      "Everything you need to know about 30–60 minute local courier dispatch in Malviya Nagar, C-Scheme, Vaishali Nagar, Mansarovar, and Raja Park—plus how discreet packaging protects privacy.",
    highlights: [
      "Orders are packed in plain, unbranded, tamper-evident outer parcels with zero external product labels.",
      "Central and South Jaipur hubs (Malviya Nagar, C-Scheme, Raja Park) typically dispatch within 25–40 minutes.",
      "Confirm live flavor stock and exact pin code ETA via WhatsApp or our Contact page before dispatch.",
    ],
  },
  {
    id: "caliburn-g3-vs-vaporesso-xros-4",
    date: "22 March 2026",
    readTime: "7 min read",
    category: "Device Reviews",
    title: "Uwell Caliburn G3 Pro vs Vaporesso XROS 4: Which Pod Kit Fits You?",
    excerpt:
      "A practical comparison of two top refillable pod systems in Jaipur—covering pod resistance options, leak resistance, battery life, and nicotine salt compatibility.",
    highlights: [
      "Caliburn G3 Pro offers an OLED display and precise wattage control with 0.4Ω, 0.6Ω, and 0.9Ω integrated pods.",
      "Vaporesso XROS 4 features COREX heating tech, pulse mode, and top-fill SSS leak-resistant pods.",
      "Both systems pair well with 50VG/50PG nicotine salts for smooth MTL draws and lower long-term cost.",
    ],
  },
  {
    id: "nicotine-salt-e-liquids-guide",
    date: "28 March 2026",
    readTime: "5 min read",
    category: "E-Liquids",
    title: "Choosing the Right Nicotine Salt E-Liquid & Coil Resistance",
    excerpt:
      "Understand the difference between 20mg, 35mg, and 50mg nicotine salts, 50VG/50PG ratios, and why matching e-liquid thickness to your pod ohm rating matters.",
    highlights: [
      "Use higher-resistance pods (0.8Ω–1.2Ω) for 35mg–50mg nicotine salts to keep draws smooth and avoid harshness.",
      "Lower-resistance pods (0.4Ω–0.6Ω) work best with lower nicotine strengths or 60VG/40PG blends.",
      "Allow a newly filled pod 5–10 minutes to prime before the first puff to prevent scorching the cotton.",
    ],
  },
];
