export type Language = 'en' | 'jp';

export interface LocalizedString {
  en: string;
  jp: string;
}

export type PhotoCategory = 
  | 'Cosplay'
  | 'Anime'
  | 'Original'
  | 'Idol'
  | 'Fashion'
  | 'Studio'
  | 'Outdoor';

export interface CameraMetadata {
  camera: string;
  lens: string;
  settings: string; // e.g. "85mm f/1.4, 1/200s, ISO 100"
  lighting: string; // e.g. "Profoto B10X + 3" Softbox"
  postNotes: string; // e.g. "Warm cinematic color grade, customized glow mask"
}

export interface PhotoItem {
  id: string;
  src: string;
  title: LocalizedString;
  character: LocalizedString;
  series: LocalizedString;
  cosplayer: string;
  cosplayerSns: string;
  location: LocalizedString;
  event?: LocalizedString;
  date: string;
  category: PhotoCategory;
  awards?: LocalizedString;
  metadata: CameraMetadata;
  aspectRatio: 'aspect-[3/4]' | 'aspect-[4/3]' | 'aspect-[1/1]' | 'aspect-[16/9]' | 'aspect-[9/16]';
}

export interface StudioPartner {
  id: string;
  name: LocalizedString;
  tagline: LocalizedString;
  location: LocalizedString;
  facilities: LocalizedString[];
  backdrops: LocalizedString[];
  equipment: string[];
  duration: LocalizedString;
  priceBonus: LocalizedString;
  imageUrl: string;
  floorPlanUrl?: string;
}

export interface PricingPlan {
  id: string;
  name: LocalizedString;
  badge?: LocalizedString;
  duration: LocalizedString;
  editedPhotos: number;
  rawFiles: LocalizedString;
  retouching: LocalizedString;
  studioIncluded: boolean;
  commercialRights: LocalizedString;
  priceEn: number;
  priceJp: number;
  featured?: boolean;
  features: LocalizedString[];
}

export interface TestimonialItem {
  id: string;
  avatar: string;
  name: string;
  role: LocalizedString;
  rating: number;
  text: LocalizedString;
  character: string;
  featuredImg: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  category: LocalizedString;
  question: LocalizedString;
  answer: LocalizedString;
}

export interface GearItem {
  category: LocalizedString;
  items: string[];
}
