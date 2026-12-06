export type ShopCategoryId =
  | 'mobile'
  | 'boutique'
  | 'restaurant'
  | 'realestate'
  | 'salon'
  | 'grocery'
  | 'academy'
  | 'medical'
  | 'bakery'
  | 'shoes'
  | 'jewelry'
  | 'tailor'
  | 'hardware'
  | 'solar'
  | 'auto'
  | 'furniture'
  | 'meat'
  | 'fruits'
  | 'bookstore'
  | 'gym'
  | 'travel'
  | 'custom';

export type PosterAspect = '9:16' | '1:1' | '16:9';

export type ProductFrameStyle = 'cutout' | 'circle' | 'arch' | 'card';

export type BadgeStyle = 'gold' | 'neon' | 'crimson';

export type LanguageMode = 'en' | 'ur' | 'roman';

export type MusicTrackId = 'none' | 'dhol_pop' | 'tech_pulse' | 'boutique_lounge' | 'food_hype';

export type VoiceLang = 'ur-PK' | 'hi-IN' | 'en-PK';

export type PaymentPlanId = 'starter' | 'pro';
export type PaymentStatus = 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED';

export interface BackgroundTheme {
  id: string;
  name: string;
  isPro: boolean;
  bgStart: string;
  bgEnd: string;
  accent: string;
  accentText: string;
  textPrimary: string;
  textSecondary: string;
  cardSurface: string;
  pattern: 'radial' | 'diagonal' | 'grid' | 'arch' | 'dots';
}

export interface PosterConfig {
  categoryId: ShopCategoryId;
  themeId: string;
  aspect: PosterAspect;
  langMode: LanguageMode;
  shopName: string;
  headline: string;
  subHeadline: string;
  priceTag: string;
  oldPrice: string;
  badgeText: string;
  badgeStyle: BadgeStyle;
  phone: string;
  address: string;
  productImageUrl: string;
  removeBg: boolean;
  bgSensitivity: number;
  frameStyle: ProductFrameStyle;
  extraPhotos: string[];
}

export interface ShopTemplate {
  id: ShopCategoryId;
  label: string;
  urduLabel: string;
  shortLabel: string;
  defaultThemeId: string;
  defaultBadgeStyle: BadgeStyle;
  defaultImageUrl: string;
  urduQuickPhrases: string[];
  presets: Record<
    LanguageMode,
    {
      shopName: string;
      headline: string;
      subHeadline: string;
      priceTag: string;
      oldPrice: string;
      badgeText: string;
      address: string;
      voiceScript: string;
    }
  >;
}

export interface DeviceQuota {
  deviceId: string;
  userName?: string;
  whatsappNumber?: string;
  freePreviewsUsed: number;
  maxFreePreviews: number;
  freePreviewsLeft: number;
  credits: number;
  isPro: boolean;
  proExpiresAt: number | null;
  canDownloadHd: boolean;
  isBlocked: boolean;
  blockReason: string | null;
}

export interface VipPayment {
  id: string;
  deviceId: string;
  userName: string;
  whatsappNumber: string;
  senderAccount: string;
  method: 'JazzCash' | 'EasyPaisa';
  plan: PaymentPlanId;
  amountPkr: number;
  creditsGranted: number;
  tid: string;
  screenshotUrl: string;
  status: PaymentStatus;
  createdAt: string;
  reviewedAt?: string;
  userBlocked?: boolean;
}
