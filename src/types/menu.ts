export type DietaryBadge = 'Signature' | 'Best Seller' | 'Vegan' | 'Oat Option' | 'New' | 'Caffeine Free';

export type TemperatureOption = 'Hot' | 'Iced' | 'Both';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  icedPrice?: number;
  image?: string;
  imageAlt?: string;
  description: string;
  tastingNotes?: string[];
  temperature: TemperatureOption;
  badges?: DietaryBadge[];
  origin?: string;
  process?: string;
  caffeineLevel?: 'None' | 'Mild' | 'Medium' | 'Strong';
}

export interface MenuCategoryPage {
  id: string;
  pageNumber: number;
  chapterLabel: string;
  title: string;
  subtitle: string;
  sectionNote?: string;
  items: MenuItem[];
}

export interface AddonItem {
  id: string;
  name: string;
  price: number;
  category: 'Milk Alternative' | 'Espresso & Syrup' | 'Topping';
}

export interface RetailBean {
  id: string;
  name: string;
  origin: string;
  roast: 'Light' | 'Medium' | 'Medium-Dark';
  notes: string;
  weight: string;
  price: number;
  image?: string;
}
