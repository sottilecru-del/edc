
export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  hoverImage?: string;
  gallery: string[];
  description: string;
  materials: string[];
}

export interface Store {
  id: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  coordinates: [number, number]; // [lat, lng]
}

export enum Page {
  HOME = 'home',
  ABOUT = 'about',
  PRODUCTS = 'products',
  CAREERS = 'careers',
  STORES = 'stores',
  CONTACT = 'contact',
  PAYMENTS = 'payments',
  FAQ = 'faq'
}
