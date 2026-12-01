export type ShopCategoryId =
  | 'mobile'
  | 'boutique'
  | 'restaurant'
  | 'realestate'
  | 'salon'
  | 'grocery'
  | 'academy';

export type PosterAspect = '9:16' | '1:1' | '16:9';

export type ProductFrameStyle = 'cutout' | 'circle' | 'arch' | 'card';

export type BadgeStyle = 'gold' | 'neon' | 'crimson';

export type LanguageMode = 'en' | 'ur' | 'roman';

export type MusicTrackId = 'none' | 'dhol_pop' | 'tech_pulse' | 'boutique_lounge' | 'food_hype';

export type VoiceLang = 'ur-PK' | 'hi-IN' | 'en-PK';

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
  shortLabel: string;
  defaultThemeId: string;
  defaultImageUrl: string;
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
  firstSeenDate: string;
  postersExported: number;
  videosExported: number;
  maxFreePosters: number;
  freePostersLeft: number | null; // null = Pro unlimited
  isPro: boolean;
  proExpiresAt: number | null;
}

export interface VipPayment {
  id: string;
  deviceId: string;
  shopName: string;
  method: 'JazzCash' | 'EasyPaisa';
  tid: string;
  senderLast4: string;
  amountPkr: number;
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: string;
  reviewedAt?: string;
}
