export type PageRoute =
  | 'home'
  | 'pendirian-pt'
  | 'tentang-kami'
  | 'hubungi-kami'
  | 'edukasi'
  | 'artikel-detail'
  | 'affiliate';

export type LegalToolTab = 'merek' | 'pt' | 'kbli' | 'pajak';

export type HeroVariant = 'pendirian-pt' | 'solusi-bisnis';

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: { label: string; text: string }[];
  steps?: { step: number; title: string; detail: string }[];
}

export interface ArticleItem {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  alt: string;
  featured?: boolean;
  sections: ArticleSection[];
  legalTip: {
    title: string;
    content: string;
  };
}

export interface PTPackage {
  id: string;
  badge: string;
  badgeVariant: 'slate' | 'brand' | 'amber';
  name: string;
  tagline: string;
  originalPrice: string;
  price: string;
  processPendirian: string;
  processLainnya: string;
  recommended?: boolean;
  facilities: string[];
  pendirianDocs: string[];
  otherDocs: string[];
  bonuses: { text: string; highlight?: boolean }[];
  ctaLabel: string;
}

export interface ServiceCarouselItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  ctaText: string;
  serviceValue: string;
}

export interface OfficeLocation {
  id: string;
  city: string;
  badge: string;
  isHeadOffice?: boolean;
  buildingName: string;
  address: string;
  hours: string;
  phoneDisplay: string;
  phoneHref: string;
  mapsUrl: string;
  image: string;
  imageAlt: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface NavigationOptions {
  anchorId?: string;
  articleSlug?: string;
  toolTab?: LegalToolTab;
  selectedService?: string;
  heroVariant?: HeroVariant;
}
