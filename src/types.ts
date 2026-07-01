export type ScreenType = 'home' | 'discover' | 'occasions' | 'gallery' | 'scanner' | 'pricing';

export interface Look {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  aspectRatio: string;
  tags: string[];
  vibe: string;
  occasion: string;
  shape: string;
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  price: string;
  matchScore: number;
  imageUrl: string;
  tags: string[];
  compatibilityReason: string;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  isPopular: boolean;
  badge?: string;
  features: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface OccasionInput {
  occasion: string;
  destination: string;
}

export interface OccasionOption {
  id: string;
  title: string;
  priceEstimate: string;
  description: string;
  imageUrl: string;
  vibeScore: string;
  compatibilityReason: string;
  features: string[];
}

export interface TelemetryLog {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warn';
}

export interface ScanMetrics {
  shoulderWidth: string;
  waistRatio: string;
  hipRatio: string;
  heightMetric: string;
  confidence: string;
}
