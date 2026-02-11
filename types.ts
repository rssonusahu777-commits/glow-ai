export enum SkinType {
  OILY = 'Oily',
  DRY = 'Dry',
  COMBINATION = 'Combination',
  SENSITIVE = 'Sensitive',
  NORMAL = 'Normal'
}

export interface UserPreferences {
  age: number;
  climate: string;
  budget: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  history?: any[];
}

export interface SkinAnalysisResult {
  date: string;
  skinType: string; // Backend returns string
  concerns: {
    acne: number;
    dryness: number;
    oil: number;
    pigmentation: number;
    darkCircles: number;
    wrinkles: number;
  };
  overallScore: number;
  summary: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  imageUrl: string;
  description: string;
  price: number;
  matchScore: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}