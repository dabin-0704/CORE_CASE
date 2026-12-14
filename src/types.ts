export type CoreType = 'all' | 'dot' | 'angel' | 'ballet';

export type CategoryType = 'all' | 'cases' | 'straps' | 'airpods' | 'magsafe';

export interface ProductColor {
  name: string;
  hex: string;
  ringColor: string;
  imageUrl?: string;
}

export interface ProductCaseTypeOption {
  name: string;
  priceDelta: number;
}

export type VisualPatternType =
  | 'dot-heartbreak'
  | 'dot-invader'
  | 'dot-cyber-bunny'
  | 'dot-tamagotchi'
  | 'dot-pixel-cat'
  | 'angel-seraphim'
  | 'angel-cherub'
  | 'angel-cross'
  | 'angel-halo'
  | 'ballet-satin-bow'
  | 'ballet-pointe-lace'
  | 'ballet-quilted-pearl'
  | 'ballet-swan-tulle'
  | 'strap-dot-beads'
  | 'strap-angel-pearl'
  | 'strap-ballet-ribbon'
  | 'airpods-dot'
  | 'airpods-angel'
  | 'airpods-ballet'
  | 'magsafe-dot'
  | 'magsafe-angel'
  | 'magsafe-ballet';

export interface Product {
  id: string;
  slug: string;
  name: string;
  koreanName: string;
  core: 'dot' | 'angel' | 'ballet';
  category: 'cases' | 'straps' | 'airpods' | 'magsafe';
  price: number;
  originalPrice?: number;
  badge?: 'BESTSELLER' | 'NEW DROP' | 'LIMITED RUN' | 'CORE PICK';
  rating: number;
  reviewCount: number;
  supportedModels: string[];
  colors: ProductColor[];
  features: string[];
  description: string;
  dropProtection?: string;
  isMagSafe: boolean;
  visualStyle: {
    bgGradient: string;
    frameColor: string;
    accentColor: string;
    cameraRingText: string;
    patternType: VisualPatternType;
    iconEmoji: string;
    subtitleText: string;
    glowColor: string;
  };
  imageUrl?: string;
  galleryImages?: string[];
  source?: string;
  option1Label?: string;
  option2Label?: string;
  option2Style?: 'swatch' | 'select';
  caseTypes?: ProductCaseTypeOption[];
  typeOptionLabel?: string;
  modelOptionLabel?: string;
  optionOrder?: 'design-type-model' | 'default';
}

export interface CartItem {
  cartId: string;
  product: Product;
  selectedModel: string;
  selectedColor?: ProductColor;
  selectedType?: string;
  quantity: number;
  unitPrice: number;
}

export interface LookbookBundle {
  id: string;
  title: string;
  subtitle: string;
  core: 'dot' | 'angel' | 'ballet';
  description: string;
  productIds: string[];
  discountPercent: number;
  totalPrice: number;
  originalPrice: number;
  themeColor: string;
}

export interface Review {
  id: string;
  userName: string;
  device: string;
  rating: number;
  date: string;
  comment: string;
  core: 'dot' | 'angel' | 'ballet';
}

export interface ProductReview {
  id: string;
  uid?: string;
  productId: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  selectedModel?: string;
  selectedColor?: string;
  selectedType?: string;
}

export interface MemberProfile {
  uid: string;
  email: string;
  fullName: string;
  nickname: string;
  favoriteCore: 'dot' | 'angel' | 'ballet';
  preferredDevice: string;
  agreedTerms: boolean;
  marketingConsent: boolean;
}

export interface LocalUser {
  uid: string;
  email: string;
  displayName: string;
}

export interface MemberOrderSummary {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  address: string;
  grandTotal: number;
  itemCount: number;
  status: 'ordered';
  createdAtLabel: string;
}


