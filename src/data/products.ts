export type Product = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  price: number;
  origin: string;
  year: string;
  material: string;
  dimensions: string;
  category: "Seating" | "Lighting" | "Tables" | "Objects";
  image: string;
  description: string;
  inStock: boolean;
  edition: string;
};

export const products: Product[] = [
  {
    id: "001",
    number: "No. 001",
    title: "Pietra Lounge",
    subtitle: "Solid travertine & smoked oak base",
    price: 4850,
    origin: "Vicenza, IT",
    year: "1968 / Reissue 2022",
    material: "Travertine, Smoked Oak",
    dimensions: "W 72 × D 76 × H 68 cm",
    category: "Seating",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop",
    description: "Originally drawn in 1968, the Pietra Lounge is reissued from original workshop drawings. Each base is cut from a single block of Roman travertine. Designed to settle, not shout.",
    inStock: true,
    edition: "Edition of 120"
  },
  {
    id: "002",
    number: "No. 002",
    title: "Atelier Column Light",
    subtitle: "Hand-thrown ceramic, linen shade",
    price: 1240,
    origin: "Arita, JP",
    year: "Atelier 03",
    material: "Stoneware, Linen, Brass",
    dimensions: "Ø 28 × H 52 cm",
    category: "Lighting",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=1200&auto=format&fit=crop",
    description: "Thrown in Arita by second-generation ceramicist T. Nakamura. The glaze is mixed with local rice ash, producing a soft, unrepeatable veil. The linen shade is hand-stitched.",
    inStock: true,
    edition: "Open edition"
  },
  {
    id: "003",
    number: "No. 003",
    title: "Archive Table — Dark",
    subtitle: "Three-plank reclaimed oak, mortise joint",
    price: 3200,
    origin: "Brandenburg, DE",
    year: "2024",
    material: "Reclaimed Oak, Cold-pressed Oil",
    dimensions: "W 180 × D 90 × H 74 cm",
    category: "Tables",
    image: "https://images.unsplash.com/photo-1533090484-07cc94c8a6f2?q=80&w=1200&auto=format&fit=crop",
    description: "Made from three single planks of 80-year-old oak recovered from a barn in Brandenburg. No veneers. Mortise-and-tenon only. Finish deepens with use and light.",
    inStock: true,
    edition: "Edition of 40"
  },
  {
    id: "004",
    number: "No. 004",
    title: "Brut Box",
    subtitle: "Cast bronze catch-all",
    price: 380,
    origin: "Lyon, FR",
    year: "Atelier 07",
    material: "Cast Bronze, Beeswax",
    dimensions: "W 16 × D 12 × H 6 cm",
    category: "Objects",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1200&auto=format&fit=crop",
    description: "Lost-wax cast in a family foundry outside Lyon. Each Brut Box is polished by hand for six hours, then sealed with beeswax. It will patina to your touch.",
    inStock: true,
    edition: "Edition of 300"
  },
  {
    id: "005",
    number: "No. 005",
    title: "Monolith Stool",
    subtitle: "Kona basalt, honed",
    price: 890,
    origin: "Madeira, PT",
    year: "2023",
    material: "Volcanic Basalt",
    dimensions: "W 36 × D 36 × H 44 cm",
    category: "Seating",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1200&auto=format&fit=crop",
    description: "A single block of basalt from São Vicente quarries, cut and honed by hand. 48kg. Will outlast every interior it enters.",
    inStock: false,
    edition: "Edition of 75"
  },
  {
    id: "006",
    number: "No. 006",
    title: "Library Sconce",
    subtitle: "Pivoting arm, mouth-blown glass",
    price: 760,
    origin: "Copenhagen, DK",
    year: "1959 / Reissue",
    material: "Aged Brass, Glass",
    dimensions: "W 18 × H 28 cm (arm 42cm)",
    category: "Lighting",
    image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=1200&auto=format&fit=crop",
    description: "Found in the archives of a Copenhagen publishing house. The joint still holds its position after 60 years. Glass blown in Holmegaard.",
    inStock: true,
    edition: "Open edition"
  }
];

export const journal = [
  {
    id: "j1",
    date: "12.07.2025",
    title: "The Weight of Things That Last",
    excerpt: "We visited the atelier in Arita where light is still measured by hand. No moodboard. Just clay, ash, and time.",
    image: "https://images.unsplash.com/photo-1493934558415-9d19f0b2b4d2?q=80&w=800&auto=format&fit=crop",
    category: "Atelier Visit",
    readTime: "6 min"
  },
  {
    id: "j2",
    date: "28.06.2025",
    title: "An Archive, Not a Catalog",
    excerpt: "Why we number editions and refuse novelty. A conversation with our archivist on acquisition and refusal.",
    image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=800&auto=format&fit=crop",
    category: "Essay",
    readTime: "9 min"
  },
  {
    id: "j3",
    date: "04.06.2025",
    title: "Berlin Apartment — 107 m², three objects only",
    excerpt: "Photographer Elise Morin spends 48 hours without moving anything. The room does the talking.",
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=800&auto=format&fit=crop",
    category: "Interior",
    readTime: "4 min"
  }
];
