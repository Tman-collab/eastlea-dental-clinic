export type ScreenId = 
  | 'home' 
  | 'trust' 
  | 'treatments' 
  | 'roadmap' 
  | 'reviews' 
  | 'contact';

export interface TreatmentTier {
  id: string;
  category: string;
  title: string;
  shortDesc: string;
  badge: string;
  duration: string;
  comfort: string;
  frequency: string;
  downtime: string;
  ctaText: string;
  whatsappMessage: string;
  items: string[];
  icon: string;
  urgent?: boolean;
}

export interface ReviewItem {
  id: string;
  tag: string;
  stars: number;
  quote: string;
  author: string;
  source: string;
  initials: string;
  bgVariant?: string;
}
