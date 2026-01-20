
import { Product } from './types';

// Curated high-quality Unsplash image IDs for real products
const STITCH_IMGS = [
  'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65',
  'https://images.unsplash.com/photo-1566576721346-d4a3b4eaad55',
  'https://images.unsplash.com/photo-1591115765373-520b7a4279b3',
  'https://images.unsplash.com/photo-1602734846297-9299fc2d4703',
  'https://images.unsplash.com/photo-1513201099705-a9746e1e201f'
];

const GOLD_RING_IMGS = [
  'https://images.unsplash.com/photo-1605100804763-247f67b3557e',
  'https://images.unsplash.com/photo-1589128777073-263566ae5e4d',
  'https://images.unsplash.com/photo-1603561591411-071c4f71a21d',
  'https://images.unsplash.com/photo-1598560912005-59a099c7d421',
  'https://images.unsplash.com/photo-1544441892-794166f4ce37'
];

const GOLD_NECKLACE_IMGS = [
  'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f',
  'https://images.unsplash.com/photo-1611085510594-7126868677f5',
  'https://images.unsplash.com/photo-1620656763407-e0732f04bd74',
  'https://images.unsplash.com/photo-1635767798638-3e25273a8236',
  'https://images.unsplash.com/photo-1602173574767-37ac01994b2a'
];

const BRACELET_IMGS = [
  'https://images.unsplash.com/photo-1611591437281-460bfbe1220a',
  'https://images.unsplash.com/photo-1573408302355-4e0b7cb9345c',
  'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338',
  'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed',
  'https://images.unsplash.com/photo-1616616677568-a46f2c75908b'
];

const CASE_IMGS = [
  'https://images.unsplash.com/photo-1603313011101-316f26a1937a',
  'https://images.unsplash.com/photo-1541807084-5c52b6b3adef',
  'https://images.unsplash.com/photo-1610792516307-ea5acd3c3b00',
  'https://images.unsplash.com/photo-1586953208448-b95a79798f07',
  'https://images.unsplash.com/photo-1629131726692-1accd0c93fd0'
];

const WATCH_IMGS = [
  'https://images.unsplash.com/photo-1524592094714-0f0654e20314',
  'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6',
  'https://images.unsplash.com/photo-1508057198894-247b23fe5ade',
  'https://images.unsplash.com/photo-1522312346375-d1ad5242949c',
  'https://images.unsplash.com/photo-1533139502658-0198f920d8e8'
];

const getImg = (arr: string[], i: number) => `${arr[i % arr.length]}?auto=format&fit=crop&q=80&w=400`;

export const PRODUCTS: Product[] = [
  // --- STITCH (10 items) ---
  ...Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    name: `Peluche Stitch Exclusive - Modèle ${i + 1}`,
    category: 'Stitch' as const,
    originalPrice: 24.90,
    salePrice: 9.99,
    image: getImg(STITCH_IMGS, i),
    description: "Une peluche authentique ultra-douce. Cadeau idéal pour les fans."
  })),
  // --- BIJOUX (25 items: Gold chains, rings, bracelets) ---
  ...Array.from({ length: 8 }, (_, i) => ({
    id: i + 11,
    name: `Bague Royale Or 18k Design ${i + 1}`,
    category: 'Bijoux' as const,
    originalPrice: 39.00,
    salePrice: 8.50,
    image: getImg(GOLD_RING_IMGS, i),
    description: "Bague raffinée avec placage or brillant. Résistante à l'eau."
  })),
  ...Array.from({ length: 8 }, (_, i) => ({
    id: i + 19,
    name: `Chaîne d'Or Maille Fine ${i + 1}`,
    category: 'Bijoux' as const,
    originalPrice: 45.00,
    salePrice: 7.99,
    image: getImg(GOLD_NECKLACE_IMGS, i),
    description: "Collier élégant en chaîne dorée, parfait pour le quotidien."
  })),
  ...Array.from({ length: 9 }, (_, i) => ({
    id: i + 27,
    name: `Gourmette Dorée Élégance ${i + 1}`,
    category: 'Bijoux' as const,
    originalPrice: 28.00,
    salePrice: 6.90,
    image: getImg(BRACELET_IMGS, i),
    description: "Bracelet chic aux finitions luxueuses. S'adapte à tous les poignets."
  })),
  // --- COQUES TELEPHONE (10 items) ---
  ...Array.from({ length: 10 }, (_, i) => ({
    id: i + 36,
    name: `Coque iPhone Rose Pailletée ${i + 1}`,
    category: 'Coques' as const,
    originalPrice: 15.00,
    salePrice: 4.95,
    image: getImg(CASE_IMGS, i),
    description: "Protection stylée anti-choc avec reflets roses luxueux."
  })),
  // --- MONTRES (5 items) ---
  ...Array.from({ length: 5 }, (_, i) => ({
    id: i + 46,
    name: `Montre Quartz Luxury Gold ${i + 1}`,
    category: 'Montres' as const,
    originalPrice: 85.00,
    salePrice: 9.90,
    image: getImg(WATCH_IMGS, i),
    description: "Précision et style. Une montre qui sublime votre tenue."
  })),
  // --- IPHONES (Special 50% Off Promo) ---
  {
    id: 51,
    name: "iPhone 17 Pro Max (Aperçu Futuriste)",
    category: 'iPhone' as const,
    originalPrice: 1699.00,
    salePrice: 849.50,
    image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=400",
    description: "L'iPhone de demain à moitié prix aujourd'hui. Stock limité."
  },
  {
    id: 52,
    name: "iPhone 13 Pro Max",
    category: 'iPhone' as const,
    originalPrice: 1099.00,
    salePrice: 549.50,
    image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&q=80&w=400",
    description: "L'excellence Apple à un prix imbattable."
  },
  {
    id: 53,
    name: "iPhone 13 Pro",
    category: 'iPhone' as const,
    originalPrice: 949.00,
    salePrice: 474.50,
    image: "https://images.unsplash.com/photo-1611186871348-b1ec696e52c9?auto=format&fit=crop&q=80&w=400",
    description: "Performance et élégance réunies."
  },
  {
    id: 54,
    name: "iPhone 11",
    category: 'iPhone' as const,
    originalPrice: 499.00,
    salePrice: 249.50,
    image: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&q=80&w=400",
    description: "Le grand classique indémodable à -50%."
  }
];
