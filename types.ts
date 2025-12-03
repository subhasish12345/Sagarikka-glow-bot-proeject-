export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  rating: number;
  reviews: number;
  category: string;
  skinType: string[];
  image: string;
  url: string;
  benefits: string[];
  isBestBuy?: boolean;
  matchReason?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  products?: Product[];
  timestamp: Date;
  sentiment?: 'excited' | 'confused' | 'neutral' | 'frustrated' | 'anxious';
}

export interface UserProfile {
  name: string;
  email: string;
  skinType?: string;
  concerns?: string[];
  budgetRange?: string;
}

export interface SentimentData {
  timestamp: string;
  score: number; // 0-100
  label: string;
}