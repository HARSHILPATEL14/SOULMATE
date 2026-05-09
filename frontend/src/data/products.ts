export interface ProductReview {
  name: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ColorVariant {
  name: string;
  hex: string;
  image: string;
}

export interface ProductOffer {
  type: "bank" | "coupon" | "partner";
  title: string;
  description: string;
  code?: string;
}

export interface EMIOption {
  provider: string;
  monthly: number;
  months: number;
  noCost: boolean;
}

export interface SellerInfo {
  name: string;
  rating: number;
  responseRate: string;
  followers: string;
  positiveFeedback: number;
}

export interface RatingBreakdown {
  stars5: number;
  stars4: number;
  stars3: number;
  stars2: number;
  stars1: number;
}

export interface QuestionAnswer {
  question: string;
  answer: string;
  askedBy: string;
  date: string;
  helpful: number;
}

export interface SizeChartEntry {
  uk: number;
  us: number;
  eu: number;
  cm: number;
}

export interface ManufacturerInfo {
  name: string;
  address: string;
  country: string;
  packerAddress: string;
  customerCare: string;
}

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  hasAR: boolean;
  category: string;
  color: string;
  rating: number;
  reviews: number;
  model: string;
  description: string;
  longDescription: string;
  tag?: string;
  returnDays: number;
  returnPolicy: string;
  deliveryDays: string;
  shipsFrom: string;
  specs: ProductSpec[];
  customerReviews: ProductReview[];
  sizes: number[];
  highlights: string[];
  // New Amazon/Nike-style fields
  colorVariants: ColorVariant[];
  offers: ProductOffer[];
  emiOptions: EMIOption[];
  seller: SellerInfo;
  warranty: string;
  careInstructions: string[];
  manufacturerInfo: ManufacturerInfo;
  ratingBreakdown: RatingBreakdown;
  questionAnswers: QuestionAnswer[];
  stockStatus: string;
  sizeChartCM: SizeChartEntry[];
}

// Default size chart to be used by the backend seeder, or can be removed if strictly from backend now.
export const defaultSizeChart: SizeChartEntry[] = [
  { uk: 6, us: 7, eu: 39, cm: 24.5 },
  { uk: 7, us: 8, eu: 40, cm: 25.5 },
  { uk: 8, us: 9, eu: 42, cm: 26.5 },
  { uk: 9, us: 10, eu: 43, cm: 27.5 },
  { uk: 10, us: 11, eu: 44, cm: 28.5 },
  { uk: 11, us: 12, eu: 45, cm: 29.5 },
  { uk: 12, us: 13, eu: 46, cm: 30.5 },
];

export const products: Product[] = []; // Removed static data as it is now served from the backend
