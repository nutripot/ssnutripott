export interface Product {
  id: string;
  number: string; // '01', '02', '03'
  title: string;
  tagline: string;
  description: string;
  price: string;
  unit: string;
  rawPrice: number;
  inrPrice: number;
  benefits: string[];
  image: string;
  alt: string;
  nutrition: {
    calories: string;
    protein: string;
    carbs: string;
    fat: string;
    keyHighlight: string;
  };
  details: {
    origin: string;
    shelfLife: string;
    storage: string;
    dietary: string[];
    servingSuggestion: string;
  };
  accentColor: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
