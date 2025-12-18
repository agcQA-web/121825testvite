export interface Property {
  id: string;
  title: string;
  location: string;
  country: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  category: string;
  availableFrom: string;
  availableTo: string;
  host: {
    name: string;
    avatar: string;
    isSuperhost: boolean;
  };
  amenities: string[];
  propertyType: string;
  instantBook: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface Category {
  id: string;
  label: string;
  icon: string;
}

export interface FilterState {
  priceRange: [number, number];
  amenities: string[];
  propertyTypes: string[];
  instantBook: boolean;
  categories: string[];
}
