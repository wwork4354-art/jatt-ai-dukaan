import type { BackgroundTheme, ShopTemplate } from '../types/shop';

export const BG_THEMES: BackgroundTheme[] = [
  {
    id: 'royal-emerald',
    name: 'Royal Emerald',
    isPro: false,
    bgStart: '#064E3B',
    bgEnd: '#022C22',
    accent: '#F59E0B',
    accentText: '#111827',
    textPrimary: '#FFFFFF',
    textSecondary: '#A7F3D0',
    cardSurface: 'rgba(255,255,255,0.08)',
    pattern: 'arch',
  },
  {
    id: 'bazaar-crimson',
    name: 'Bazaar Sale Red',
    isPro: false,
    bgStart: '#991B1B',
    bgEnd: '#450A0A',
    accent: '#FACC15',
    accentText: '#111827',
    textPrimary: '#FFFFFF',
    textSecondary: '#FECACA',
    cardSurface: 'rgba(255,255,255,0.1)',
    pattern: 'diagonal',
  },
  {
    id: 'midnight-gold',
    name: 'Midnight Obsidian',
    isPro: false,
    bgStart: '#111827',
    bgEnd: '#030712',
    accent: '#FBBF24',
    accentText: '#0F172A',
    textPrimary: '#F9FAFB',
    textSecondary: '#CBD5E1',
    cardSurface: 'rgba(255,255,255,0.07)',
    pattern: 'grid',
  },
  {
    id: 'clean-ivory',
    name: 'Clean Ivory Studio',
    isPro: false,
    bgStart: '#FAF8F5',
    bgEnd: '#EDE9E0',
    accent: '#0F766E',
    accentText: '#FFFFFF',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    cardSurface: 'rgba(15,23,42,0.05)',
    pattern: 'dots',
  },
  {
    id: 'cobalt-tech',
    name: 'Cobalt Tech',
    isPro: false,
    bgStart: '#1E3A8A',
    bgEnd: '#0F172A',
    accent: '#38BDF8',
    accentText: '#082F49',
    textPrimary: '#FFFFFF',
    textSecondary: '#BAE6FD',
    cardSurface: 'rgba(255,255,255,0.09)',
    pattern: 'radial',
  },
  {
    id: 'saffron-mango',
    name: 'Saffron Mango',
    isPro: false,
    bgStart: '#EA580C',
    bgEnd: '#7C2D12',
    accent: '#FEF08A',
    accentText: '#431407',
    textPrimary: '#FFFFFF',
    textSecondary: '#FED7AA',
    cardSurface: 'rgba(255,255,255,0.1)',
    pattern: 'radial',
  },
  {
    id: 'mughal-maroon',
    name: 'Mughal Maroon Gold',
    isPro: true,
    bgStart: '#6B1D2F',
    bgEnd: '#2E0912',
    accent: '#EAB308',
    accentText: '#1F080D',
    textPrimary: '#FFFDF7',
    textSecondary: '#FDE68A',
    cardSurface: 'rgba(255,255,255,0.08)',
    pattern: 'arch',
  },
  {
    id: 'peacock-teal',
    name: 'Peacock Teal',
    isPro: true,
    bgStart: '#0F766E',
    bgEnd: '#042F2E',
    accent: '#FB923C',
    accentText: '#FFFFFF',
    textPrimary: '#FFFFFF',
    textSecondary: '#99F6E4',
    cardSurface: 'rgba(255,255,255,0.08)',
    pattern: 'diagonal',
  },
  {
    id: 'rose-gold-salon',
    name: 'Rose Gold Luxe',
    isPro: true,
    bgStart: '#FDF2F8',
    bgEnd: '#FBCFE8',
    accent: '#9D174D',
    accentText: '#FFFFFF',
    textPrimary: '#500724',
    textSecondary: '#831843',
    cardSurface: 'rgba(157,23,77,0.07)',
    pattern: 'dots',
  },
  {
    id: 'neon-cyber',
    name: 'Neon Electro',
    isPro: true,
    bgStart: '#1E1B4B',
    bgEnd: '#090D16',
    accent: '#2DD4BF',
    accentText: '#042F2E',
    textPrimary: '#FFFFFF',
    textSecondary: '#A5B4FC',
    cardSurface: 'rgba(45,212,191,0.09)',
    pattern: 'grid',
  },
  {
    id: 'sunset-coral',
    name: 'Sunset Coral',
    isPro: true,
    bgStart: '#E11D48',
    bgEnd: '#881337',
    accent: '#FDE047',
    accentText: '#4C0519',
    textPrimary: '#FFFFFF',
    textSecondary: '#FFE4E6',
    cardSurface: 'rgba(255,255,255,0.1)',
    pattern: 'radial',
  },
  {
    id: 'indigo-silk',
    name: 'Indigo Silk',
    isPro: true,
    bgStart: '#312E81',
    bgEnd: '#1E1B4B',
    accent: '#F472B6',
    accentText: '#FFFFFF',
    textPrimary: '#FFFFFF',
    textSecondary: '#C7D2FE',
    cardSurface: 'rgba(255,255,255,0.08)',
    pattern: 'arch',
  },
  {
    id: 'mint-market',
    name: 'Fresh Mint Mart',
    isPro: true,
    bgStart: '#ECFDF5',
    bgEnd: '#D1FAE5',
    accent: '#047857',
    accentText: '#FFFFFF',
    textPrimary: '#064E3B',
    textSecondary: '#065F46',
    cardSurface: 'rgba(4,120,87,0.07)',
    pattern: 'dots',
  },
  {
    id: 'desert-sand',
    name: 'Desert Estate',
    isPro: true,
    bgStart: '#292524',
    bgEnd: '#1C1917',
    accent: '#D97706',
    accentText: '#FFFFFF',
    textPrimary: '#FAFAF9',
    textSecondary: '#D6D3D1',
    cardSurface: 'rgba(217,119,6,0.12)',
    pattern: 'grid',
  },
  {
    id: 'jade-garden',
    name: 'Jade Garden',
    isPro: true,
    bgStart: '#14532D',
    bgEnd: '#052E16',
    accent: '#A3E635',
    accentText: '#1A2E05',
    textPrimary: '#FFFFFF',
    textSecondary: '#BBF7D0',
    cardSurface: 'rgba(255,255,255,0.08)',
    pattern: 'radial',
  },
  {
    id: 'ruby-festive',
    name: 'Ruby Festive',
    isPro: true,
    bgStart: '#7F1D1D',
    bgEnd: '#18181B',
    accent: '#F59E0B',
    accentText: '#111827',
    textPrimary: '#FFFFFF',
    textSecondary: '#FCA5A5',
    cardSurface: 'rgba(255,255,255,0.08)',
    pattern: 'diagonal',
  },
  {
    id: 'espresso-cream',
    name: 'Espresso Cafe',
    isPro: true,
    bgStart: '#451A03',
    bgEnd: '#1C0A00',
    accent: '#FDBA74',
    accentText: '#431407',
    textPrimary: '#FFFBEB',
    textSecondary: '#FDE68A',
    cardSurface: 'rgba(255,255,255,0.09)',
    pattern: 'arch',
  },
  {
    id: 'sky-academy',
    name: 'Sky Campus',
    isPro: true,
    bgStart: '#0369A1',
    bgEnd: '#0C4A6E',
    accent: '#FACC15',
    accentText: '#0F172A',
    textPrimary: '#FFFFFF',
    textSecondary: '#BAE6FD',
    cardSurface: 'rgba(255,255,255,0.1)',
    pattern: 'grid',
  },
  {
    id: 'plum-majesty',
    name: 'Plum Majesty',
    isPro: true,
    bgStart: '#581C87',
    bgEnd: '#2E1065',
    accent: '#FDE047',
    accentText: '#3B0764',
    textPrimary: '#FFFFFF',
    textSecondary: '#E9D5FF',
    cardSurface: 'rgba(255,255,255,0.09)',
    pattern: 'radial',
  },
  {
    id: 'tangerine-pop',
    name: 'Tangerine Pop',
    isPro: true,
    bgStart: '#FFF7ED',
    bgEnd: '#FFEDD5',
    accent: '#C2410C',
    accentText: '#FFFFFF',
    textPrimary: '#431407',
    textSecondary: '#9A3412',
    cardSurface: 'rgba(194,65,12,0.07)',
    pattern: 'diagonal',
  },
  {
    id: 'forest-olive',
    name: 'Forest Olive',
    isPro: true,
    bgStart: '#365314',
    bgEnd: '#1A2E05',
    accent: '#FDE047',
    accentText: '#1A2E05',
    textPrimary: '#FFFFFF',
    textSecondary: '#D9F99D',
    cardSurface: 'rgba(255,255,255,0.08)',
    pattern: 'dots',
  },
  {
    id: 'pearl-minimal',
    name: 'Pearl Boutique',
    isPro: true,
    bgStart: '#F1F5F9',
    bgEnd: '#E2E8F0',
    accent: '#BE123C',
    accentText: '#FFFFFF',
    textPrimary: '#0F172A',
    textSecondary: '#475569',
    cardSurface: 'rgba(15,23,42,0.05)',
    pattern: 'arch',
  },
];

function svgDataUrl(body: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">${body}</svg>`
  )}`;
}

export const ACADEMY_CREST_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#ffffff"/>
  <circle cx="200" cy="200" r="145" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="10"/>
  <path d="M200 95 L310 145 L200 195 L90 145 Z" fill="#1E3A8A"/>
  <path d="M130 165 V225 C130 250 270 250 270 225 V165 L200 198 Z" fill="#2563EB"/>
  <rect x="296" y="148" width="8" height="72" rx="4" fill="#F59E0B"/>
  <circle cx="300" cy="226" r="10" fill="#F59E0B"/>
  <text x="200" y="295" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="30" fill="#1E3A8A">100% RESULT</text>
  <text x="200" y="328" text-anchor="middle" font-family="sans-serif" font-weight="600" font-size="18" fill="#475569">ADMISSIONS OPEN</text>
`);

const MEDICAL_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#FFFFFF"/>
  <circle cx="200" cy="180" r="128" fill="#ECFDF5" stroke="#059669" stroke-width="8"/>
  <rect x="174" y="102" width="52" height="156" rx="12" fill="#DC2626"/>
  <rect x="122" y="154" width="156" height="52" rx="12" fill="#DC2626"/>
  <rect x="85" y="245" width="70" height="92" rx="14" fill="#0F766E"/>
  <rect x="97" y="232" width="46" height="16" rx="5" fill="#111827"/>
  <rect x="97" y="268" width="46" height="36" rx="6" fill="#FFFFFF"/>
  <rect x="242" y="255" width="82" height="74" rx="14" fill="#FEF3C7" stroke="#D97706" stroke-width="4"/>
  <circle cx="266" cy="280" r="9" fill="#EF4444"/>
  <circle cx="300" cy="280" r="9" fill="#059669"/>
  <circle cx="266" cy="306" r="9" fill="#059669"/>
  <circle cx="300" cy="306" r="9" fill="#EF4444"/>
  <text x="200" y="366" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="22" fill="#065F46">100% GENUINE MEDICINES</text>
`);

const BAKERY_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#FFFBEB"/>
  <circle cx="200" cy="195" r="138" fill="#FEF3C7" stroke="#D97706" stroke-width="7"/>
  <rect x="95" y="235" width="210" height="65" rx="16" fill="#78350F"/>
  <rect x="120" y="175" width="160" height="60" rx="14" fill="#92400E"/>
  <path d="M95 245 Q120 265 145 245 Q170 265 195 245 Q220 265 245 245 Q275 265 305 245 L305 235 L95 235 Z" fill="#FDE68A"/>
  <path d="M120 185 Q145 205 170 185 Q200 205 230 185 Q255 205 280 185 L280 175 L120 175 Z" fill="#FBBF24"/>
  <circle cx="160" cy="158" r="16" fill="#E11D48"/>
  <circle cx="200" cy="148" r="20" fill="#DC2626"/>
  <circle cx="240" cy="158" r="16" fill="#E11D48"/>
  <rect x="195" y="102" width="10" height="32" rx="4" fill="#F59E0B"/>
  <ellipse cx="200" cy="95" rx="8" ry="13" fill="#EF4444"/>
  <text x="200" y="352" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="23" fill="#78350F">FRESH CAKES &amp; MITHAI</text>
`);

const SHOES_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#FFFDF9"/>
  <circle cx="200" cy="190" r="136" fill="#FCE7F3" stroke="#9D174D" stroke-width="7"/>
  <path d="M80 235 C85 185 135 160 175 190 L225 205 C265 215 315 220 320 250 L315 270 L78 270 Z" fill="#1E293B"/>
  <path d="M78 258 L318 258 L314 275 L80 275 Z" fill="#F59E0B"/>
  <path d="M155 182 L175 165 M175 188 L195 172 M195 196 L213 180" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
  <rect x="210" y="110" width="96" height="84" rx="16" fill="#881337" stroke="#FDE047" stroke-width="4"/>
  <path d="M234 110 C234 78 282 78 282 110" fill="none" stroke="#FDE047" stroke-width="7" stroke-linecap="round"/>
  <rect x="248" y="142" width="20" height="14" rx="4" fill="#FDE047"/>
  <text x="200" y="346" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="22" fill="#881337">TRENDY SHOES &amp; BAGS</text>
`);

const JEWELRY_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#111827"/>
  <circle cx="200" cy="188" r="136" fill="#1F2937" stroke="#FBBF24" stroke-width="7"/>
  <path d="M125 145 C135 235 265 235 275 145" fill="none" stroke="#F59E0B" stroke-width="12" stroke-linecap="round"/>
  <circle cx="145" cy="185" r="8" fill="#FEF08A"/>
  <circle cx="172" cy="206" r="10" fill="#FEF08A"/>
  <circle cx="200" cy="214" r="14" fill="#FDE047"/>
  <circle cx="228" cy="206" r="10" fill="#FEF08A"/>
  <circle cx="255" cy="185" r="8" fill="#FEF08A"/>
  <polygon points="200,82 228,112 200,145 172,112" fill="#38BDF8" stroke="#FFFFFF" stroke-width="4"/>
  <rect x="155" y="246" width="90" height="62" rx="14" fill="#BE185D" stroke="#FBBF24" stroke-width="4"/>
  <rect x="182" y="230" width="36" height="18" rx="4" fill="#FBBF24"/>
  <text x="200" y="356" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="21" fill="#FDE047">BRIDAL GOLD &amp; GLAM</text>
`);

const TAILOR_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#FAF8F5"/>
  <circle cx="200" cy="190" r="136" fill="#EEF2FF" stroke="#3730A3" stroke-width="7"/>
  <rect x="112" y="215" width="176" height="44" rx="10" fill="#1E1B4B"/>
  <rect x="125" y="175" width="150" height="40" rx="10" fill="#4338CA"/>
  <rect x="138" y="138" width="124" height="38" rx="10" fill="#F59E0B"/>
  <line x1="150" y1="100" x2="255" y2="205" stroke="#0F172A" stroke-width="11" stroke-linecap="round"/>
  <line x1="250" y1="100" x2="145" y2="205" stroke="#334155" stroke-width="11" stroke-linecap="round"/>
  <circle cx="145" cy="212" r="18" fill="none" stroke="#DC2626" stroke-width="7"/>
  <circle cx="255" cy="212" r="18" fill="none" stroke="#DC2626" stroke-width="7"/>
  <text x="200" y="346" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="21" fill="#1E1B4B">MASTER TAILOR &amp; FABRICS</text>
`);

const HARDWARE_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#F8FAFC"/>
  <circle cx="200" cy="190" r="136" fill="#F0FDFA" stroke="#0F766E" stroke-width="7"/>
  <path d="M115 245 H235 V170 C235 125 290 125 290 165" fill="none" stroke="#334155" stroke-width="24" stroke-linecap="round"/>
  <rect x="102" y="220" width="48" height="50" rx="10" fill="#0F766E"/>
  <rect x="155" y="188" width="44" height="14" rx="7" fill="#F59E0B"/>
  <path d="M290 185 C276 205 276 225 290 225 C304 225 304 205 290 185 Z" fill="#0EA5E9"/>
  <path d="M120 120 L195 195" stroke="#EA580C" stroke-width="18" stroke-linecap="round"/>
  <circle cx="115" cy="115" r="20" fill="#475569"/>
  <text x="200" y="346" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="21" fill="#0F766E">SANITARY &amp; HARDWARE</text>
`);

const SOLAR_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#0F172A"/>
  <circle cx="290" cy="105" r="46" fill="#FACC15"/>
  <circle cx="290" cy="105" r="64" fill="none" stroke="#FDE047" stroke-width="5" stroke-dasharray="12 10"/>
  <polygon points="75,245 140,145 315,145 255,245" fill="#1D4ED8" stroke="#38BDF8" stroke-width="6"/>
  <line x1="115" y1="195" x2="285" y2="195" stroke="#93C5FD" stroke-width="4"/>
  <line x1="185" y1="145" x2="130" y2="245" stroke="#93C5FD" stroke-width="4"/>
  <line x1="250" y1="145" x2="195" y2="245" stroke="#93C5FD" stroke-width="4"/>
  <rect x="148" y="255" width="104" height="60" rx="10" fill="#10B981" stroke="#FFFFFF" stroke-width="4"/>
  <polygon points="204,264 186,288 200,288 194,308 214,282 199,282" fill="#FEF08A"/>
  <text x="200" y="356" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="21" fill="#4ADE80">A-GRADE SOLAR SYSTEM</text>
`);

const AUTO_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#18181B"/>
  <circle cx="200" cy="185" r="136" fill="#27272A" stroke="#EF4444" stroke-width="7"/>
  <path d="M85 220 L125 168 L235 162 L292 195 L322 204 L322 238 L78 238 Z" fill="#DC2626"/>
  <path d="M135 174 L228 170 L268 196 L130 196 Z" fill="#93C5FD"/>
  <circle cx="132" cy="242" r="28" fill="#09090B" stroke="#E4E4E7" stroke-width="7"/>
  <circle cx="272" cy="242" r="28" fill="#09090B" stroke="#E4E4E7" stroke-width="7"/>
  <circle cx="132" cy="242" r="10" fill="#FACC15"/>
  <circle cx="272" cy="242" r="10" fill="#FACC15"/>
  <rect x="150" y="112" width="100" height="28" rx="8" fill="#FACC15"/>
  <text x="200" y="131" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="14" fill="#111827">ZERO METER</text>
  <text x="200" y="352" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="21" fill="#FACC15">AUTO &amp; BIKE SHOWROOM</text>
`);

const FURNITURE_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#FAF5EE"/>
  <circle cx="200" cy="188" r="136" fill="#F5EBE0" stroke="#92400E" stroke-width="7"/>
  <rect x="92" y="162" width="216" height="72" rx="18" fill="#0F766E"/>
  <rect x="76" y="196" width="32" height="62" rx="10" fill="#0D9488"/>
  <rect x="292" y="196" width="32" height="62" rx="10" fill="#0D9488"/>
  <rect x="96" y="232" width="208" height="28" rx="8" fill="#78350F"/>
  <rect x="112" y="260" width="16" height="24" rx="4" fill="#451A03"/>
  <rect x="272" y="260" width="16" height="24" rx="4" fill="#451A03"/>
  <rect x="130" y="176" width="38" height="32" rx="8" fill="#FDE047"/>
  <rect x="232" y="176" width="38" height="32" rx="8" fill="#FDE047"/>
  <text x="200" y="348" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="21" fill="#78350F">SHEESHAM WOOD FURNITURE</text>
`);

const MEAT_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#FFF7F7"/>
  <circle cx="200" cy="188" r="136" fill="#FEE2E2" stroke="#B91C1C" stroke-width="7"/>
  <ellipse cx="200" cy="215" rx="108" ry="58" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="5"/>
  <ellipse cx="165" cy="208" rx="46" ry="26" fill="#DC2626"/>
  <circle cx="176" cy="208" r="9" fill="#FEF2F2"/>
  <path d="M210 215 C235 182 278 188 286 214 C278 240 235 246 210 215 Z" fill="#0284C7"/>
  <polygon points="282,214 304,196 304,232" fill="#0369A1"/>
  <rect x="135" y="102" width="130" height="38" rx="19" fill="#047857"/>
  <text x="200" y="127" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="18" fill="#FFFFFF">100% HALAL</text>
  <text x="200" y="346" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="21" fill="#991B1B">FRESH MEAT &amp; FISH</text>
`);

const FRUITS_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#F7FEE7"/>
  <circle cx="200" cy="188" r="136" fill="#ECFCCB" stroke="#4D7C0F" stroke-width="7"/>
  <circle cx="152" cy="180" r="40" fill="#EF4444"/>
  <circle cx="242" cy="182" r="42" fill="#F59E0B"/>
  <circle cx="198" cy="145" r="38" fill="#FACC15"/>
  <path d="M185 108 C205 88 228 96 218 116 Z" fill="#16A34A"/>
  <path d="M104 205 H296 L272 280 H128 Z" fill="#92400E"/>
  <line x1="115" y1="232" x2="285" y2="232" stroke="#FDE68A" stroke-width="5"/>
  <line x1="122" y1="256" x2="278" y2="256" stroke="#FDE68A" stroke-width="5"/>
  <text x="200" y="348" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="21" fill="#365314">FARM FRESH SABZI &amp; PHAL</text>
`);

const BOOKSTORE_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#F8FAFC"/>
  <circle cx="200" cy="188" r="136" fill="#EFF6FF" stroke="#1D4ED8" stroke-width="7"/>
  <rect x="108" y="220" width="184" height="36" rx="8" fill="#1E40AF"/>
  <rect x="118" y="180" width="164" height="36" rx="8" fill="#DC2626"/>
  <rect x="128" y="140" width="144" height="36" rx="8" fill="#059669"/>
  <path d="M242 92 L276 126 L216 186 L182 152 Z" fill="#F59E0B"/>
  <polygon points="182,152 216,186 174,194" fill="#1E293B"/>
  <text x="200" y="346" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="21" fill="#1E3A8A">BOOKS &amp; STATIONERY</text>
`);

const GYM_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#0F172A"/>
  <circle cx="200" cy="188" r="136" fill="#1E293B" stroke="#2DD4BF" stroke-width="7"/>
  <rect x="120" y="176" width="160" height="24" rx="6" fill="#E2E8F0"/>
  <rect x="92" y="136" width="26" height="104" rx="8" fill="#2DD4BF"/>
  <rect x="70" y="152" width="18" height="72" rx="6" fill="#FACC15"/>
  <rect x="282" y="136" width="26" height="104" rx="8" fill="#2DD4BF"/>
  <rect x="312" y="152" width="18" height="72" rx="6" fill="#FACC15"/>
  <polygon points="208,108 182,152 204,152 194,186 226,138 202,138" fill="#FACC15"/>
  <text x="200" y="348" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="21" fill="#2DD4BF">FITNESS &amp; BODYBUILDING</text>
`);

const TRAVEL_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#ECFDF5"/>
  <circle cx="200" cy="185" r="134" fill="#065F46" stroke="#F59E0B" stroke-width="7"/>
  <circle cx="200" cy="195" r="90" fill="none" stroke="#A7F3D0" stroke-width="4" stroke-dasharray="10 6"/>
  <path d="M120 205 L280 140 L235 190 L265 215 L220 212 L195 245 L186 208 L120 205 Z" fill="#FACC15"/>
  <rect x="135" y="232" width="58" height="72" rx="8" fill="#111827" stroke="#F59E0B" stroke-width="3"/>
  <circle cx="164" cy="264" r="14" fill="none" stroke="#F59E0B" stroke-width="3"/>
  <text x="200" y="352" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="21" fill="#064E3B">UMRAH &amp; VISA AGENCY</text>
`);

const CUSTOM_SVG = svgDataUrl(`
  <rect width="400" height="400" rx="48" fill="#FAF8F5"/>
  <circle cx="200" cy="188" r="136" fill="#F3E8FF" stroke="#6B21A8" stroke-width="7"/>
  <rect x="108" y="168" width="184" height="118" rx="14" fill="#FFFFFF" stroke="#6B21A8" stroke-width="5"/>
  <path d="M92 168 L112 118 H288 L308 168 Z" fill="#D97706"/>
  <rect x="128" y="118" width="32" height="50" fill="#065F46"/>
  <rect x="184" y="118" width="32" height="50" fill="#065F46"/>
  <rect x="240" y="118" width="32" height="50" fill="#065F46"/>
  <rect x="150" y="200" width="100" height="46" rx="10" fill="#6B21A8"/>
  <text x="200" y="229" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="20" fill="#FDE047">GRAND SALE</text>
  <text x="200" y="350" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="21" fill="#581C87">APNI MARZI KI DUKAAN</text>
`);

export const SHOP_TEMPLATES: ShopTemplate[] = [
  {
    id: 'mobile',
    label: 'Mobile & Electronics',
    urduLabel: 'موبائل اینڈ الیکٹرانکس',
    shortLabel: 'Mobile',
    defaultThemeId: 'cobalt-tech',
    defaultBadgeStyle: 'neon',
    defaultImageUrl: '/src/assets/images/product_mobile_phone_1796125393964.jpg',
    urduQuickPhrases: [
      'میگا موبائل ایکسچینج آفر',
      'پی ٹی اے اپرووڈ اور وارنٹی',
      'آسان ماہانہ اقساط پر',
      'پرانا فون دیں نیا لیں',
      'باکس پیک موبائل سیل',
      'ہول سیل ریٹ پر دستیاب',
    ],
    presets: {
      en: {
        shopName: 'Al-Rehman Mobile Hub',
        headline: '50% Mega Exchange Offer',
        subHeadline: 'PTA Approved · Official Warranty · Zero Markup Installments',
        priceTag: 'Rs. 145,000',
        oldPrice: 'Rs. 185,000',
        badgeText: 'MEGA SALE',
        address: 'Hall Road, Shop 14, Lahore',
        voiceScript:
          'Welcome to Al-Rehman Mobile Hub! Grab our Mega Exchange Offer with official warranty and huge discounts today. Visit us at Hall Road Lahore or WhatsApp now!',
      },
      ur: {
        shopName: 'الرحمٰن موبائل ہب',
        headline: 'میگا موبائل ایکسچینج آفر',
        subHeadline: 'پی ٹی اے اپرووڈ · آفیشل وارنٹی · آسان اقساط دستیاب ہیں',
        priceTag: 'Rs. 145,000',
        oldPrice: 'Rs. 185,000',
        badgeText: '50% آفر',
        address: 'ہال روڈ، شاپ نمبر 14، لاہور',
        voiceScript:
          'الرحمٰن موبائل ہب میں خوش آمدید! آج ہی شاندار موبائل ایکسچینج آفر اور آفیشل وارنٹی کے ساتھ بڑی بچت حاصل کریں۔ ابھی واٹس ایپ پر رابطہ کریں!',
      },
      roman: {
        shopName: 'Al-Rehman Mobile Hub',
        headline: 'Purana Phone Do, Naya Lo!',
        subHeadline: 'PTA Approved · Asaan Iqsaat · Brand New Box Pack',
        priceTag: 'Rs. 145,000',
        oldPrice: 'Rs. 185,000',
        badgeText: 'DHAMAKA OFFER',
        address: 'Hall Road, Shop 14, Lahore',
        voiceScript:
          'Assalam-o-Alaikum! Al-Rehman Mobile Hub par purana phone dein aur naya box pack phone lein asaan iqsaat par. Abhi WhatsApp karein!',
      },
    },
  },
  {
    id: 'boutique',
    label: 'Clothing / Boutique',
    urduLabel: 'کپڑے اور بوتیک',
    shortLabel: 'Boutique',
    defaultThemeId: 'royal-emerald',
    defaultBadgeStyle: 'gold',
    defaultImageUrl: '/src/assets/images/product_boutique_suit_1796125394792.jpg',
    urduQuickPhrases: [
      'عید اور شادی کلیکشن سیل',
      'فلیٹ 40% ڈسکاؤنٹ آفر',
      'خالص لان اور ریشم سوٹ',
      'فری کیش آن ڈلیوری',
      'نیا اسٹاک آگیا ہے',
      'برانڈڈ 3 پیس سوٹ',
    ],
    presets: {
      en: {
        shopName: 'Noor Mahal Boutique',
        headline: 'Festive Embroidered Sale',
        subHeadline: 'Pure Silk & Organza 3-Piece · Free Cash on Delivery Nationwide',
        priceTag: 'Rs. 6,990',
        oldPrice: 'Rs. 11,500',
        badgeText: 'FLAT 40% OFF',
        address: 'Tariq Road, Main Market, Karachi',
        voiceScript:
          'Discover festive elegance at Noor Mahal Boutique! Get flat 40 percent off our luxury 3-piece embroidered silk collection with free delivery nationwide.',
      },
      ur: {
        shopName: 'نور محل بوتیک',
        headline: 'عید اور شادی کلیکشن سیل',
        subHeadline: 'خالص ریشم اور آرگینزا 3 پیس سوٹ · پورے پاکستان میں فری ڈلیوری',
        priceTag: 'Rs. 6,990',
        oldPrice: 'Rs. 11,500',
        badgeText: '40% بچت',
        address: 'طارق روڈ، مین مارکیٹ، کراچی',
        voiceScript:
          'نور محل بوتیک کی نئی عید اور شادی کلیکشن پر شاندار 40 فیصد تک رعایت! پورے پاکستان میں فری کیش آن ڈلیوری کے لیے ابھی آرڈر کریں۔',
      },
      roman: {
        shopName: 'Noor Mahal Boutique',
        headline: 'Shadi & Eid Sale — Flat 40% Off',
        subHeadline: 'Luxury Embroidered 3-Piece · Free Home Delivery',
        priceTag: 'Rs. 6,990',
        oldPrice: 'Rs. 11,500',
        badgeText: 'EID SPECIAL',
        address: 'Tariq Road, Main Market, Karachi',
        voiceScript:
          'Noor Mahal Boutique ki shandaar Eid aur Shadi collection par flat 40 percent off! Poore Pakistan mein free delivery ke liye abhi order karein!',
      },
    },
  },
  {
    id: 'restaurant',
    label: 'Restaurant / Fast Food',
    urduLabel: 'ریسٹورنٹ اور فاسٹ فوڈ',
    shortLabel: 'Food',
    defaultThemeId: 'bazaar-crimson',
    defaultBadgeStyle: 'crimson',
    defaultImageUrl: '/src/assets/images/product_fast_food_1796125395541.jpg',
    urduQuickPhrases: [
      'بمپر فیملی برگر ڈیل',
      'بائے ون گیٹ ون فری',
      '30 منٹ میں فری ڈلیوری',
      'گرما گرم زنگر اور فرائز',
      'آج کی اسپیشل آفر',
      'مزیدار باربی کیو پلیٹر',
    ],
    presets: {
      en: {
        shopName: 'Lahori Flame Grill',
        headline: 'Double Smash Combo Deal',
        subHeadline: '2 Juicy Smash Burgers + Loaded Fries + 2 Chilled Drinks',
        priceTag: 'Rs. 899',
        oldPrice: 'Rs. 1,450',
        badgeText: 'BUY 1 GET 1',
        address: 'MM Alam Road, Gulberg III, Lahore',
        voiceScript:
          'Hungry? Head to Lahori Flame Grill for our sizzling Double Smash Combo Deal at just 899 rupees! Hot delivery in 30 minutes!',
      },
      ur: {
        shopName: 'لاہوری فلیم گرل',
        headline: 'ڈبل برگر اور فرائز بمپر ڈیل',
        subHeadline: '2 گرما گرم برگر + کرسپی فرائز + 2 کولڈ ڈرنکس صرف 899 میں',
        priceTag: 'Rs. 899',
        oldPrice: 'Rs. 1,450',
        badgeText: 'بمپر ڈیل',
        address: 'ایم ایم عالم روڈ، گلبرگ 3، لاہور',
        voiceScript:
          'مزیدار ڈبل برگر، کرسپی فرائز اور کولڈ ڈرنک کی بمپر ڈیل صرف 899 روپے میں! لاہوری فلیم گرل سے ابھی اپنا آرڈر بک کروائیں۔',
      },
      roman: {
        shopName: 'Lahori Flame Grill',
        headline: 'Aaj Ki Dhamaka Zinger Deal!',
        subHeadline: '2 Double Burger + Crispy Fries + Drinks · 30 Min Delivery',
        priceTag: 'Rs. 899',
        oldPrice: 'Rs. 1,450',
        badgeText: 'HOT DEAL',
        address: 'MM Alam Road, Gulberg III, Lahore',
        voiceScript:
          'Bhook lagi hai? Lahori Flame Grill ki garma garam double burger aur fries deal sirf 899 rupay mein! Abhi WhatsApp par order karein!',
      },
    },
  },
  {
    id: 'realestate',
    label: 'Real Estate / Property',
    urduLabel: 'ریئل اسٹیٹ اور پراپرٹی',
    shortLabel: 'Property',
    defaultThemeId: 'midnight-gold',
    defaultBadgeStyle: 'gold',
    defaultImageUrl: '/src/assets/images/product_real_estate_1796125394934.jpg',
    urduQuickPhrases: [
      'فوری قبضہ آسان اقساط پر',
      'پرائم لوکیشن پلاٹ برائے فروخت',
      'نیا لگژری گھر خریدیں',
      '100% محفوظ سرمایہ کاری',
      'بجلی گیس پانی دستیاب',
      'بکنگ صرف 10% سے شروع',
    ],
    presets: {
      en: {
        shopName: 'Jatt Estate & Builders',
        headline: '10 Marla Designer Villa',
        subHeadline: 'DHA Phase 6 · 5 Master Beds · Ready for Possession',
        priceTag: 'Rs. 3.45 Cr',
        oldPrice: 'Rs. 3.80 Cr',
        badgeText: 'HOT LISTING',
        address: 'Main Boulevard, DHA Phase 6, Lahore',
        voiceScript:
          'Invest in your dream home with Jatt Estate and Builders! Brand new 10 Marla luxury designer villa ready for possession on easy terms.',
      },
      ur: {
        shopName: 'جٹ اسٹیٹ اینڈ بلڈرز',
        headline: '10 مرلہ جدید لگژری ولا برائے فروخت',
        subHeadline: 'ڈی ایچ اے فیز 6 · 5 بیڈرومز · فوری قبضہ اور آسان شرائط',
        priceTag: 'Rs. 3.45 Cr',
        oldPrice: 'Rs. 3.80 Cr',
        badgeText: 'پرائم لوکیشن',
        address: 'مین بلیوارڈ، ڈی ایچ اے فیز 6، لاہور',
        voiceScript:
          'جٹ اسٹیٹ اینڈ بلڈرز لایا ہے ڈی ایچ اے فیز 6 میں شاندار 10 مرلہ لگژری گھر فوری قبضے کے ساتھ۔ وزٹ کے لیے آج ہی رابطہ کریں!',
      },
      roman: {
        shopName: 'Jatt Estate & Builders',
        headline: 'Apna Ghar Asaan Iqsaat Par!',
        subHeadline: '10 Marla Luxury Villa · DHA Phase 6 · Immediate Possession',
        priceTag: 'Rs. 3.45 Cr',
        oldPrice: 'Rs. 3.80 Cr',
        badgeText: 'PRIME PLOT',
        address: 'Main Boulevard, DHA Phase 6, Lahore',
        voiceScript:
          'Jatt Estate and Builders ke saath apna khwabon ka ghar khareedein! DHA Phase 6 mein 10 Marla luxury villa fori qabzay ke saath.',
      },
    },
  },
  {
    id: 'salon',
    label: 'Beauty Salon',
    urduLabel: 'بیوٹی سیلون',
    shortLabel: 'Salon',
    defaultThemeId: 'rose-gold-salon',
    defaultBadgeStyle: 'gold',
    defaultImageUrl: '/src/assets/images/product_beauty_salon_1796125394710.jpg',
    urduQuickPhrases: [
      'برائیڈل میک اپ اسپیشل آفر',
      'ہائیڈرا فیشل 40% ڈسکاؤنٹ',
      'پارٹی میک اپ اور ہیئر اسٹائل',
      'کیراٹین اور ہیئر ٹریٹمنٹ',
      'عید گلو اسپیشل پیکج',
      'آج ہی اپائنٹمنٹ بک کریں',
    ],
    presets: {
      en: {
        shopName: 'Sana Bridal & Glow Studio',
        headline: 'Bridal & Hydra Facial Offer',
        subHeadline: 'Signature Party & Bridal Glam · Imported Organic Skincare',
        priceTag: 'Rs. 14,500',
        oldPrice: 'Rs. 24,000',
        badgeText: '40% OFF',
        address: 'F-7 Markaz, Jinnah Super, Islamabad',
        voiceScript:
          'Glow like never before at Sana Bridal and Glow Studio! Book our Bridal Makeup and Hydra Facial package this week and save 40 percent.',
      },
      ur: {
        shopName: 'ثنا برائیڈل اینڈ گلو اسٹوڈیو',
        headline: 'برائیڈل میک اپ اور فیشل اسپیشل',
        subHeadline: 'ہائیڈرا فیشل + پارٹی میک اپ + ہیئر اسٹائلنگ مکمل پیکج',
        priceTag: 'Rs. 14,500',
        oldPrice: 'Rs. 24,000',
        badgeText: 'اسپیشل پیکج',
        address: 'ایف 7 مرکز، جناح سپر، اسلام آباد',
        voiceScript:
          'ثنا برائیڈل اینڈ گلو اسٹوڈیو پر برائیڈل میک اپ اور ہائیڈرا فیشل پیکج پر شاندار رعایت! آج ہی اپنی اپائنٹمنٹ بک کروائیں۔',
      },
      roman: {
        shopName: 'Sana Bridal & Glow Studio',
        headline: 'Bridal + Hydra Facial Dhamaka Deal',
        subHeadline: 'Signature Glam Makeup · Imported Organic Facial',
        priceTag: 'Rs. 14,500',
        oldPrice: 'Rs. 24,000',
        badgeText: 'GLOW DEAL',
        address: 'F-7 Markaz, Jinnah Super, Islamabad',
        voiceScript:
          'Sana Bridal Studio par payein Bridal Makeup aur Hydra Facial ka shandaar package 40 percent discount par! Abhi booking karwayein!',
      },
    },
  },
  {
    id: 'grocery',
    label: 'Grocery / Superstore',
    urduLabel: 'کریانہ اور سپر اسٹور',
    shortLabel: 'Grocery',
    defaultThemeId: 'mint-market',
    defaultBadgeStyle: 'gold',
    defaultImageUrl: '/src/assets/images/product_grocery_basket_1796125393591.jpg',
    urduQuickPhrases: [
      'ماہانہ راشن بچت آفر',
      'چینی، آٹا اور گھی ہول سیل ریٹ',
      'فری ہوم ڈلیوری سروس',
      'رمضان اور عید بچت بازار',
      'خالص اور معیاری اشیاء',
      'آج ہی آرڈر بک کروائیں',
    ],
    presets: {
      en: {
        shopName: 'Bismillah Mart & Superstore',
        headline: 'Monthly Rashan Bachat Deal',
        subHeadline: 'Basmati Rice + Cooking Oil + Fresh Fruits & Daily Essentials',
        priceTag: 'Rs. 4,500',
        oldPrice: 'Rs. 6,200',
        badgeText: 'WHOLESALE RATE',
        address: 'Saddar Bazaar, Main Chowk, Rawalpindi',
        voiceScript:
          'Save big on your monthly groceries at Bismillah Mart! Get our complete Monthly Rashan Family Pack at wholesale rates with doorstep delivery.',
      },
      ur: {
        shopName: 'بسم اللہ مارٹ اینڈ سپر اسٹور',
        headline: 'ماہانہ راشن بچت بازار آفر',
        subHeadline: 'باسمتی چاول + کوکنگ آئل + تازہ پھل اور روزمرہ اشیاء ہول سیل ریٹ پر',
        priceTag: 'Rs. 4,500',
        oldPrice: 'Rs. 6,200',
        badgeText: 'بچت آفر',
        address: 'صدر بازار، مین چوک، راولپنڈی',
        voiceScript:
          'بسم اللہ مارٹ پر ماہانہ راشن پیکج خریدیں ہول سیل ریٹ پر اور گھر بیٹھے فری ڈلیوری حاصل کریں۔ آج ہی واٹس ایپ کریں!',
      },
      roman: {
        shopName: 'Bismillah Mart & Superstore',
        headline: 'Mahana Rashan Bachat Package!',
        subHeadline: 'Basmati Chawal + Oil + Fresh Fruits · Wholesale Rates',
        priceTag: 'Rs. 4,500',
        oldPrice: 'Rs. 6,200',
        badgeText: 'BACHAT DEAL',
        address: 'Saddar Bazaar, Main Chowk, Rawalpindi',
        voiceScript:
          'Bismillah Mart par payein pooray mahine ka Rashan wholesale rate par! Abhi WhatsApp par order karein aur free home delivery payein.',
      },
    },
  },
  {
    id: 'academy',
    label: 'Academy / Tuition',
    urduLabel: 'اکیڈمی اور ٹیوشن',
    shortLabel: 'Academy',
    defaultThemeId: 'sky-academy',
    defaultBadgeStyle: 'gold',
    defaultImageUrl: ACADEMY_CREST_SVG,
    urduQuickPhrases: [
      'میٹرک اور ایف ایس سی داخلے جاری',
      '100% بورڈ رزلٹ کی ضمانت',
      '3 دن کی مفت ٹرائل کلاسز',
      'ہفتہ وار ٹیسٹ سسٹم',
      'ماہر اور تجربہ کار اساتذہ',
      'ایم ڈی کیٹ اور انٹری ٹیسٹ',
    ],
    presets: {
      en: {
        shopName: 'Bright Future Science Academy',
        headline: 'Matric, FSc & MDCAT Admissions',
        subHeadline: 'Morning & Evening Batches · Weekly Tests · 100% Board Guarantee',
        priceTag: 'Rs. 3,500/mo',
        oldPrice: 'Rs. 5,000/mo',
        badgeText: 'FREE TRIAL WEEK',
        address: 'Commercial Market, Satellite Town, Gujranwala',
        voiceScript:
          'Admissions are open at Bright Future Science Academy! Join our Matric, FSc, and MDCAT batches with weekly tests and top board mentors.',
      },
      ur: {
        shopName: 'برائٹ فیوچر سائنس اکیڈمی',
        headline: 'میٹرک، ایف ایس سی اور ایم ڈی کیٹ داخلے',
        subHeadline: 'ماہر اساتذہ · ہفتہ وار ٹیسٹ سسٹم · 100 فیصد کامیابی کی ضمانت',
        priceTag: 'Rs. 3,500/mo',
        oldPrice: 'Rs. 5,000/mo',
        badgeText: 'داخلے جاری ہیں',
        address: 'کمرشل مارکیٹ، سیٹلائٹ ٹاؤن، گوجرانوالہ',
        voiceScript:
          'برائٹ فیوچر سائنس اکیڈمی میں میٹرک اور ایف ایس سی کے نئے بیچز میں داخلے جاری ہیں۔ مفت ٹرائل کلاس کے لیے آج ہی تشریف لائیں!',
      },
      roman: {
        shopName: 'Bright Future Science Academy',
        headline: 'Matric & FSc New Batches Open!',
        subHeadline: 'Expert Teachers · Weekly Tests · 3 Days Free Demo Classes',
        priceTag: 'Rs. 3,500/mo',
        oldPrice: 'Rs. 5,000/mo',
        badgeText: 'ADMISSIONS OPEN',
        address: 'Commercial Market, Satellite Town, Gujranwala',
        voiceScript:
          'Bright Future Science Academy mein Matric aur FSc ke naye batches shuru ho gaye hain! 3 din free demo classes ke liye abhi WhatsApp karein!',
      },
    },
  },
  {
    id: 'medical',
    label: 'Medical Store / Pharmacy',
    urduLabel: 'میڈیکل اسٹور',
    shortLabel: 'Medical',
    defaultThemeId: 'clean-ivory',
    defaultBadgeStyle: 'crimson',
    defaultImageUrl: MEDICAL_SVG,
    urduQuickPhrases: [
      '24 گھنٹے کھلا ہے',
      'اصل اور معیاری ادویات',
      'ہر دوائی پر 10% رعایت',
      'فری ہوم ڈلیوری ادویات',
      'شوگر اور بی پی چیک اپ مفت',
      'مستند فارماسسٹ موجود',
    ],
    presets: {
      en: {
        shopName: 'Shifa Care Pharmacy & Store',
        headline: 'Flat 10% Off All Medicines',
        subHeadline: '100% Genuine Stock · Cold Chain Vaccines · Free Home Delivery',
        priceTag: '10% OFF',
        oldPrice: 'MRP Rate',
        badgeText: 'OPEN 24 HOURS',
        address: 'Jail Road, Opposite Services Hospital, Lahore',
        voiceScript:
          'Trust Shifa Care Pharmacy for 100 percent genuine medicines with flat 10 percent discount and 24-hour doorstep delivery across the city.',
      },
      ur: {
        shopName: 'شفا کیئر فارمیسی اینڈ میڈیکل اسٹور',
        headline: 'تمام ادویات پر 10% خصوصی رعایت',
        subHeadline: '100% اصل اور مستند ادویات · 24 گھنٹے فری ہوم ڈلیوری سروس',
        priceTag: '10% رعایت',
        oldPrice: 'پورا ریٹ',
        badgeText: '24 گھنٹے سروس',
        address: 'جیل روڈ، بالمقابل سروسز ہسپتال، لاہور',
        voiceScript:
          'شفا کیئر فارمیسی پر پائیں 100 فیصد اصل ادویات 10 فیصد رعایت اور 24 گھنٹے فری ہوم ڈلیوری کے ساتھ۔ پرچی واٹس ایپ کریں!',
      },
      roman: {
        shopName: 'Shifa Care Pharmacy',
        headline: 'Har Dawai Par Flat 10% Discount',
        subHeadline: '100% Asli Medicines · 24/7 Open · Free Home Delivery',
        priceTag: '10% OFF',
        oldPrice: 'Market Rate',
        badgeText: '24/7 OPEN',
        address: 'Jail Road, Opposite Services Hospital, Lahore',
        voiceScript:
          'Shifa Care Pharmacy par milein 100 percent asli medicines flat 10 percent discount aur free home delivery ke saath. Parchi WhatsApp karein!',
      },
    },
  },
  {
    id: 'bakery',
    label: 'Bakery & Sweets',
    urduLabel: 'بیکری اینڈ سویٹس',
    shortLabel: 'Bakery',
    defaultThemeId: 'espresso-cream',
    defaultBadgeStyle: 'gold',
    defaultImageUrl: BAKERY_SVG,
    urduQuickPhrases: [
      'خالص دیسی گھی کی مٹھائی',
      'تازہ برتھ ڈے اور ویڈنگ کیک',
      'بیکری بسکٹ اور رس اسپیشل',
      'کسٹم کیک 2 گھنٹے میں تیار',
      'شادی اور تحفہ بکس آفر',
      'تازہ اور خالص معیار',
    ],
    presets: {
      en: {
        shopName: 'Shahi Bakers & Desi Sweets',
        headline: 'Pure Desi Ghee Mithai & Cakes',
        subHeadline: 'Custom Birthday Cakes · Fresh Warm Patties · Gift Hampers',
        priceTag: 'Rs. 1,150/kg',
        oldPrice: 'Rs. 1,450/kg',
        badgeText: 'FRESH DAILY',
        address: 'Chota Bazaar, Model Town Link Road, Lahore',
        voiceScript:
          'Celebrate every occasion with Shahi Bakers and Desi Sweets! Order fresh custom cakes and pure desi ghee mithai delivered hot to your door.',
      },
      ur: {
        shopName: 'شاہی بیکرز اینڈ دیسی سویٹس',
        headline: 'خالص دیسی گھی کی تازہ مٹھائی اور کیک',
        subHeadline: 'کسٹم برتھ ڈے کیک · گرما گرم پیٹیز · شادی بھاجی کے خصوصی بکس',
        priceTag: 'Rs. 1,150/kg',
        oldPrice: 'Rs. 1,450/kg',
        badgeText: 'تازہ بیکنگ',
        address: 'ماڈل ٹاؤن لنک روڈ، لاہور',
        voiceScript:
          'شاہی بیکرز اینڈ دیسی سویٹس کی خالص دیسی گھی مٹھائی اور تازہ کیکس کے ساتھ اپنی خوشیاں دوبالا کریں۔ آج ہی آرڈر بک کروائیں!',
      },
      roman: {
        shopName: 'Shahi Bakers & Sweets',
        headline: 'Asli Desi Ghee Mithai & Custom Cakes',
        subHeadline: 'Fresh Birthday Cakes · Garma Garam Samosay · Shadi Boxes',
        priceTag: 'Rs. 1,150/kg',
        oldPrice: 'Rs. 1,450/kg',
        badgeText: 'DESI GHEE',
        address: 'Model Town Link Road, Lahore',
        voiceScript:
          'Shahi Bakers par payein asli desi ghee ki taaza mithai aur custom birthday cakes! Ghar baithay order ke liye abhi WhatsApp karein!',
      },
    },
  },
  {
    id: 'shoes',
    label: 'Shoes & Bags',
    urduLabel: 'جوتے اور بیگز',
    shortLabel: 'Shoes',
    defaultThemeId: 'mughal-maroon',
    defaultBadgeStyle: 'gold',
    defaultImageUrl: SHOES_SVG,
    urduQuickPhrases: [
      'چمڑے کے جوتے اور چپل سیل',
      'لیڈیز ہینڈ بیگ بمپر آفر',
      'عید اسپیشل جوتے فلیٹ 30% آف',
      'اسپورٹس جوگرز اور اسکول شوز',
      'پشاور چپل اور کھسہ کلیکشن',
      'کیش آن ڈلیوری دستیاب',
    ],
    presets: {
      en: {
        shopName: 'Bata & Craft Footwear Studio',
        headline: 'Leather Shoes & Handbag Sale',
        subHeadline: 'Peshawari Chappal · Sports Sneakers · Luxury Bridal Clutches',
        priceTag: 'Rs. 2,499',
        oldPrice: 'Rs. 3,900',
        badgeText: 'FLAT 35% OFF',
        address: 'Anarkali Bazaar, Shop 22, Lahore',
        voiceScript:
          'Step up in style at Craft Footwear Studio! Enjoy flat 35 percent off genuine leather shoes, sneakers, and ladies handbags today.',
      },
      ur: {
        shopName: 'کرافٹ فٹ ویئر اینڈ بیگز اسٹوڈیو',
        headline: 'لیدر شوز اور لیڈیز بیگز میگا سیل',
        subHeadline: 'پشاوری چپل · جوگرز · برائیڈل کلچ اور اسکول بیگز نیا اسٹاک',
        priceTag: 'Rs. 2,499',
        oldPrice: 'Rs. 3,900',
        badgeText: '35% ڈسکاؤنٹ',
        address: 'انارکلی بازار، شاپ نمبر 22، لاہور',
        voiceScript:
          'کرافٹ فٹ ویئر پر خالص چمڑے کے جوتوں اور جدید لیڈیز ہینڈ بیگز پر 35 فیصد تک رعایت! آج ہی وزٹ کریں یا واٹس ایپ پر منگوائیں۔',
      },
      roman: {
        shopName: 'Craft Footwear & Bags',
        headline: 'Asli Leather Shoes & Ladies Bags Sale',
        subHeadline: 'Peshawari Chappal · Sneakers · Branded Handbags',
        priceTag: 'Rs. 2,499',
        oldPrice: 'Rs. 3,900',
        badgeText: '35% OFF',
        address: 'Anarkali Bazaar, Shop 22, Lahore',
        voiceScript:
          'Craft Footwear par asli leather shoes, Peshawari chappal aur ladies handbags par 35 percent discount! Abhi WhatsApp par order karein!',
      },
    },
  },
  {
    id: 'jewelry',
    label: 'Jewelry & Cosmetics',
    urduLabel: 'جیولری اور کاسمیٹکس',
    shortLabel: 'Jewelry',
    defaultThemeId: 'midnight-gold',
    defaultBadgeStyle: 'gold',
    defaultImageUrl: JEWELRY_SVG,
    urduQuickPhrases: [
      'برائیڈل کندن جیولری سیٹ',
      'امپورٹڈ اوریجنل کاسمیٹکس',
      '22 کیرٹ گولڈ پلیٹڈ کلیکشن',
      'شادی سیزن 30% اسپیشل آف',
      'پرفیوم اور میک اپ گفٹ سیٹ',
      'معیار کی مکمل ضمانت',
    ],
    presets: {
      en: {
        shopName: 'Zaveri Jewels & Glam',
        headline: 'Bridal Kundan & Makeup Offer',
        subHeadline: '24K Gold-Plated Sets · Original Imported Fragrances & Lip Kits',
        priceTag: 'Rs. 5,999',
        oldPrice: 'Rs. 9,500',
        badgeText: 'BRIDAL DEAL',
        address: 'Liberty Market, Main Plaza, Lahore',
        voiceScript:
          'Shine at every event with Zaveri Jewels and Glam! Shop our gold-plated bridal kundan sets and original imported cosmetics at special wedding prices.',
      },
      ur: {
        shopName: 'زویری جیولز اینڈ کاسمیٹکس',
        headline: 'برائیڈل کندن جیولری اور میک اپ سیل',
        subHeadline: '24 کیرٹ گولڈ پلیٹڈ سیٹ · اوریجنل امپورٹڈ پرفیومز اور میک اپ',
        priceTag: 'Rs. 5,999',
        oldPrice: 'Rs. 9,500',
        badgeText: 'شادی اسپیشل',
        address: 'لبرٹی مارکیٹ، مین پلازہ، لاہور',
        voiceScript:
          'زویری جیولز اینڈ کاسمیٹکس سے پائیں شاندار برائیڈل کندن سیٹ اور اوریجنل امپورٹڈ میک اپ خاص رعایت پر۔ ابھی رابطہ کریں!',
      },
      roman: {
        shopName: 'Zaveri Jewels & Glam',
        headline: 'Bridal Kundan Sets & Original Makeup',
        subHeadline: '24K Gold Plated Jewelry · Imported Perfumes & Lip Kits',
        priceTag: 'Rs. 5,999',
        oldPrice: 'Rs. 9,500',
        badgeText: 'GLAM SALE',
        address: 'Liberty Market, Main Plaza, Lahore',
        voiceScript:
          'Zaveri Jewels par shandaar bridal kundan sets aur 100 percent original cosmetics par khaas riyayat! Abhi WhatsApp par order karein!',
      },
    },
  },
  {
    id: 'tailor',
    label: 'Tailor & Fabrics',
    urduLabel: 'درزی اور کپڑا',
    shortLabel: 'Tailor',
    defaultThemeId: 'indigo-silk',
    defaultBadgeStyle: 'gold',
    defaultImageUrl: TAILOR_SVG,
    urduQuickPhrases: [
      'گارنٹی شدہ نفیس سلائی',
      'واش اینڈ ویئر اور کاٹن کلیکشن',
      'عید اور شادی کے سوٹ سلائی',
      '3 دن میں ارجنٹ سوٹ تیار',
      'شلوار قمیض اور واسکٹ اسپیشل',
      'کپڑے اور سلائی کا مکمل پیکج',
    ],
    presets: {
      en: {
        shopName: 'Royal Master Tailor & Fabrics',
        headline: 'Bespoke Shalwar Kameez & Suiting',
        subHeadline: 'Premium Wash & Wear + Master Stitching · 4-Day Express Delivery',
        priceTag: 'Rs. 2,800',
        oldPrice: 'Rs. 3,800',
        badgeText: 'EXPERT FIT',
        address: 'Karkhano / Saddar Cloth Market, Peshawar',
        voiceScript:
          'Look sharp with Royal Master Tailor and Fabrics! Get premium unstitched suiting with bespoke fitting and express 4-day stitching.',
      },
      ur: {
        shopName: 'رائل ماسٹر ٹیلر اینڈ فیبرکس',
        headline: 'عمدہ کپڑا اور گارنٹی شدہ نفیس سلائی',
        subHeadline: 'پریمیم واش اینڈ ویئر · شلوار قمیض · کُرتا اور واسکٹ اسپیشلسٹ',
        priceTag: 'Rs. 2,800',
        oldPrice: 'Rs. 3,800',
        badgeText: 'ماسٹر فٹنگ',
        address: 'مین کلاتھ مارکیٹ، صدر بازار',
        voiceScript:
          'رائل ماسٹر ٹیلر اینڈ فیبرکس پر پائیں اعلیٰ کوالٹی کا کپڑا اور نفیس سلائی صرف 4 دن میں! آج ہی ناپ کروائیں۔',
      },
      roman: {
        shopName: 'Royal Master Tailor & Fabrics',
        headline: 'Aala Kapra Aur Nafees Silai Guarantee',
        subHeadline: 'Wash & Wear + Egyptian Cotton · Express 4-Day Stitching',
        priceTag: 'Rs. 2,800',
        oldPrice: 'Rs. 3,800',
        badgeText: 'EXPRESS FIT',
        address: 'Main Cloth Market, Saddar Bazaar',
        voiceScript:
          'Royal Master Tailor par payein behtareen wash and wear kapra aur zabardast silai sirf 4 din mein! Aaj hi tashreef layein.',
      },
    },
  },
  {
    id: 'hardware',
    label: 'Hardware & Sanitary',
    urduLabel: 'ہارڈویئر اور سینیٹری',
    shortLabel: 'Hardware',
    defaultThemeId: 'peacock-teal',
    defaultBadgeStyle: 'neon',
    defaultImageUrl: HARDWARE_SVG,
    urduQuickPhrases: [
      'مکمل باتھ روم سینیٹری سیٹ',
      'پائپ، نلکے اور واٹر موٹر سیل',
      'پینٹ اور کنسٹرکشن ہارڈویئر',
      'ہول سیل ریٹ ٹھیکیداروں کے لیے',
      '10 سالہ لیکج فری وارنٹی',
      'سائٹ پر فری ڈلیوری',
    ],
    presets: {
      en: {
        shopName: 'Al-Fatah Sanitary & Hardware',
        headline: 'Complete Bath & Pipe Mega Deal',
        subHeadline: 'Master Brass Taps · PPRC Pipes · Imported Tiles & Water Pumps',
        priceTag: 'Rs. 18,500',
        oldPrice: 'Rs. 24,500',
        badgeText: 'BUILDER RATE',
        address: 'Brandreth Road, Hardware Market, Lahore',
        voiceScript:
          'Building or renovating? Get factory wholesale rates on brass sanitary fittings, PPRC pipes, tiles, and paints at Al-Fatah Sanitary and Hardware.',
      },
      ur: {
        shopName: 'الفتح سینیٹری اینڈ ہارڈویئر اسٹور',
        headline: 'مکمل باتھ روم سینیٹری اور پائپ پیکج',
        subHeadline: 'معیاری پیتل کے نلکے · پی پی آر سی پائپ · ٹائلز اور واٹر پمپس',
        priceTag: 'Rs. 18,500',
        oldPrice: 'Rs. 24,500',
        badgeText: 'ہول سیل ریٹ',
        address: 'برینڈرتھ روڈ، ہارڈویئر مارکیٹ، لاہور',
        voiceScript:
          'گھر کی تعمیر یا مرمت کے لیے الفتح سینیٹری اینڈ ہارڈویئر سے خریدیں پائپ، نلکے اور باتھ روم سیٹ فیکٹری ہول سیل ریٹ پر!',
      },
      roman: {
        shopName: 'Al-Fatah Sanitary & Hardware',
        headline: 'Ghar Ki Tameer — Factory Wholesale Rate',
        subHeadline: 'Brass Sanitary Taps · PPRC Pipes · Paint & Power Tools',
        priceTag: 'Rs. 18,500',
        oldPrice: 'Rs. 24,500',
        badgeText: 'FACTORY RATE',
        address: 'Brandreth Road, Hardware Market, Lahore',
        voiceScript:
          'Al-Fatah Sanitary and Hardware par payein complete bathroom fittings, pipes aur paint factory wholesale rate par. Abhi call karein!',
      },
    },
  },
  {
    id: 'solar',
    label: 'Solar & Electronics',
    urduLabel: 'سولر سسٹم',
    shortLabel: 'Solar',
    defaultThemeId: 'jade-garden',
    defaultBadgeStyle: 'neon',
    defaultImageUrl: SOLAR_SVG,
    urduQuickPhrases: [
      'بجلی کے بل سے مکمل نجات',
      '5 کلو واٹ سولر سسٹم آفر',
      'اے گریڈ مونو پرک پینلز',
      '25 سالہ پینل وارنٹی',
      'فری ہوم سروے اور انسٹالیشن',
      'آسان اقساط پر سولر لگوائیں',
    ],
    presets: {
      en: {
        shopName: 'Pak Sun Solar & Inverters',
        headline: '5kW Complete Solar Package',
        subHeadline: 'Tier-1 N-Type Panels · Hybrid Inverter · Free Net Metering Setup',
        priceTag: 'Rs. 545,000',
        oldPrice: 'Rs. 625,000',
        badgeText: 'ZERO BILL',
        address: 'Hall Road / Gulberg Energy Hub, Lahore',
        voiceScript:
          'Say goodbye to heavy electricity bills! Book your Tier-1 5 kilowatt hybrid solar package with 25-year panel warranty at Pak Sun Solar.',
      },
      ur: {
        shopName: 'پاک سن سولر اینڈ الیکٹرانکس',
        headline: 'بجلی کے بل سے نجات — 5KW سولر پیکج',
        subHeadline: 'اے گریڈ سولر پینلز · ہائبرڈ انورٹر · 25 سالہ وارنٹی اور فری فٹنگ',
        priceTag: 'Rs. 545,000',
        oldPrice: 'Rs. 625,000',
        badgeText: 'زیرو بجلی بل',
        address: 'ہال روڈ، سولر مارکیٹ، لاہور',
        voiceScript:
          'بجلی کے بھاری بلوں سے ہمیشہ کے لیے نجات! پاک سن سولر سے لگوائیں اے گریڈ 5 کلو واٹ ہائبرڈ سولر سسٹم 25 سالہ وارنٹی کے ساتھ۔',
      },
      roman: {
        shopName: 'Pak Sun Solar & Electronics',
        headline: 'Bijli Ka Bill Zero — 5kW Solar Deal!',
        subHeadline: 'Tier-1 A-Grade Panels · Hybrid Inverter · Free Installation',
        priceTag: 'Rs. 545,000',
        oldPrice: 'Rs. 625,000',
        badgeText: 'ZERO BILL',
        address: 'Hall Road, Solar Market, Lahore',
        voiceScript:
          'Bijli ke mehnge billon se chhutkara payein! Pak Sun Solar se lagwayein Tier-1 5kW solar system 25 saal warranty ke saath.',
      },
    },
  },
  {
    id: 'auto',
    label: 'Auto / Bike Showroom',
    urduLabel: 'موٹر سائیکل اور کار شوروم',
    shortLabel: 'Auto',
    defaultThemeId: 'ruby-festive',
    defaultBadgeStyle: 'crimson',
    defaultImageUrl: AUTO_SVG,
    urduQuickPhrases: [
      'زیرو میٹر بائیک آسان اقساط پر',
      'فوری بائیو میٹرک اور رجسٹریشن',
      'پرانی گاڑی بدلیں نئی لیں',
      'کم سے کم ایڈوانس صرف 25 ہزار',
      'تمام ماڈلز اسٹاک میں موجود',
      'گھر بیٹھے بکنگ کروائیں',
    ],
    presets: {
      en: {
        shopName: 'Punjab Motors & Bike Showroom',
        headline: 'Zero Meter 125 & Cars On Installments',
        subHeadline: 'Low Down Payment · Same-Day Biometric · Cash & Easy Monthly Plans',
        priceTag: 'Rs. 234,900',
        oldPrice: 'Rs. 255,000',
        badgeText: 'ZERO MARKUP',
        address: 'McLeod Road / Jail Road Auto Hub, Lahore',
        voiceScript:
          'Ride home today from Punjab Motors! Brand new zero-meter bikes and verified cars available on cash and easy low-down-payment installments.',
      },
      ur: {
        shopName: 'پنجاب موٹرز اینڈ بائیک شوروم',
        headline: 'نئی موٹر سائیکل اور کاریں آسان اقساط پر',
        subHeadline: 'کم سے کم ایڈوانس · فوری بائیو میٹرک · زیرو میٹر گاڑیاں دستیاب',
        priceTag: 'Rs. 234,900',
        oldPrice: 'Rs. 255,000',
        badgeText: 'آسان اقساط',
        address: 'میکلوڈ روڈ / جیل روڈ آٹو مارکیٹ، لاہور',
        voiceScript:
          'پنجاب موٹرز شوروم سے حاصل کریں زیرو میٹر موٹر سائیکلیں اور تصدیق شدہ گاڑیاں نقد اور آسان ماہانہ اقساط پر!',
      },
      roman: {
        shopName: 'Punjab Motors & Bike Showroom',
        headline: 'Zero Meter 125 Bike Asaan Iqsaat Par',
        subHeadline: 'Kam Advance · Fori Biometric · Cash & Monthly Installments',
        priceTag: 'Rs. 234,900',
        oldPrice: 'Rs. 255,000',
        badgeText: 'INSTANT BIKE',
        address: 'McLeod Road Auto Market, Lahore',
        voiceScript:
          'Punjab Motors par milein zero meter bikes aur verified cars kam advance aur asaan mahana iqsaat par! Abhi showroom tashreef layein!',
      },
    },
  },
  {
    id: 'furniture',
    label: 'Furniture & Home Decor',
    urduLabel: 'فرنیچر',
    shortLabel: 'Furniture',
    defaultThemeId: 'desert-sand',
    defaultBadgeStyle: 'gold',
    defaultImageUrl: FURNITURE_SVG,
    urduQuickPhrases: [
      'شیشم کی لکڑی کا مضبوط فرنیچر',
      'مکمل جہیز فرنیچر پیکج آفر',
      'لگژری صوفہ سیٹ 30% بچت',
      '10 سالہ گارنٹی کے ساتھ',
      'اپنی مرضی کا ڈیزائن اور رنگ',
      'فری ہوم ڈلیوری پورے شہر میں',
    ],
    presets: {
      en: {
        shopName: 'Chiniot Royal Wood Furniture',
        headline: 'Solid Sheesham Jahez & Sofa Set',
        subHeadline: '7-Seater Velvet Sofa + King Bed Set · Direct Karkhana Factory Price',
        priceTag: 'Rs. 135,000',
        oldPrice: 'Rs. 185,000',
        badgeText: 'FACTORY PRICE',
        address: 'Main Furniture Market, Chiniot / Lahore',
        voiceScript:
          'Upgrade your home with Chiniot Royal Wood Furniture! Handcrafted solid Sheesham wood beds and velvet sofa sets at direct factory prices.',
      },
      ur: {
        shopName: 'چنیوٹ رائل ووڈ فرنیچر',
        headline: 'خالص شیشم کا مکمل جہیز اور صوفہ سیٹ',
        subHeadline: '7 سیٹر لگژری صوفہ + کنگ بیڈ سیٹ · ڈائریکٹ کارخانہ ریٹ پر',
        priceTag: 'Rs. 135,000',
        oldPrice: 'Rs. 185,000',
        badgeText: 'کارخانہ ریٹ',
        address: 'مین فرنیچر مارکیٹ، چنیوٹ روڈ',
        voiceScript:
          'چنیوٹ رائل ووڈ فرنیچر پر خالص شیشم کی لکڑی کا مضبوط جہیز فرنیچر اور صوفہ سیٹ خریدیں ڈائریکٹ کارخانہ ریٹ پر!',
      },
      roman: {
        shopName: 'Chiniot Royal Wood Furniture',
        headline: 'Asli Sheesham Jahez & Sofa Package',
        subHeadline: '7-Seater Luxury Sofa + King Bed · Direct Karkhana Rate',
        priceTag: 'Rs. 135,000',
        oldPrice: 'Rs. 185,000',
        badgeText: 'FACTORY DEAL',
        address: 'Main Furniture Market, Chiniot Road',
        voiceScript:
          'Chiniot Royal Wood Furniture par payein mazboot sheesham wood ka jahez package aur luxury sofa set seedha karkhana rate par!',
      },
    },
  },
  {
    id: 'meat',
    label: 'Meat / Chicken / Fish Shop',
    urduLabel: 'مرغی اور گوشت',
    shortLabel: 'Meat & Fish',
    defaultThemeId: 'bazaar-crimson',
    defaultBadgeStyle: 'crimson',
    defaultImageUrl: MEAT_SVG,
    urduQuickPhrases: [
      'تازہ ذبح شدہ حلال گوشت',
      'بغیر پانی والا صاف چکن',
      'تازہ دریائی مچھلی اور قیمہ',
      'صفائی کی 100% گارنٹی',
      'گھر بیٹھے فری ڈلیوری',
      'شادی اور دعوت کا آرڈر بک',
    ],
    presets: {
      en: {
        shopName: 'Madina Halal Meat & Fish',
        headline: 'Fresh Zabiha Mutton, Chicken & Fish',
        subHeadline: '100% Hygienic Cuts · No Water Injection · Free 45-Min Delivery',
        priceTag: 'Rs. 640/kg',
        oldPrice: 'Rs. 760/kg',
        badgeText: '100% HALAL',
        address: 'Main Bazaar, Ichhra / Gulberg, Lahore',
        voiceScript:
          'Order 100 percent fresh zabiha halal chicken, mutton, beef, and river fish from Madina Halal Meat with hygienic packing and fast delivery.',
      },
      ur: {
        shopName: 'مدینہ حلال میٹ، چکن اینڈ فش شاپ',
        headline: 'تازہ حلال مٹن، چکن اور دریائی مچھلی',
        subHeadline: '100% صفائی اور خالص ذبیحہ · بغیر چربی اور پانی · فری ہوم ڈلیوری',
        priceTag: 'Rs. 640/kg',
        oldPrice: 'Rs. 760/kg',
        badgeText: 'تازہ اور حلال',
        address: 'مین بازار، اچھرہ، لاہور',
        voiceScript:
          'مدینہ حلال میٹ شاپ سے منگوائیں روزانہ تازہ ذبح شدہ بکرے کا گوشت، صاف چکن اور مچھلی مکمل صفائی اور فری ڈلیوری کے ساتھ!',
      },
      roman: {
        shopName: 'Madina Halal Meat & Fish',
        headline: 'Taaza Halal Chicken, Mutton & Machli',
        subHeadline: '100% Saaf & Hygienic · Bilkul Taaza Zabiha · Free Delivery',
        priceTag: 'Rs. 640/kg',
        oldPrice: 'Rs. 760/kg',
        badgeText: 'TAAZA HALAL',
        address: 'Main Bazaar, Ichhra, Lahore',
        voiceScript:
          'Madina Halal Meat shop se ghar baithay mangwayein rozana ka taaza halal chicken, mutton aur river fish bilkul saaf safai ke saath!',
      },
    },
  },
  {
    id: 'fruits',
    label: 'Fruits & Vegetables',
    urduLabel: 'سبزی اور پھل',
    shortLabel: 'Fruits/Veg',
    defaultThemeId: 'forest-olive',
    defaultBadgeStyle: 'gold',
    defaultImageUrl: FRUITS_SVG,
    urduQuickPhrases: [
      'باغ کے تازہ آم اور پھل',
      'روزانہ منڈی ریٹ پر سبزی',
      'آرگینک اور کیمیکل سے پاک',
      'گھر بیٹھے سبزی باسکٹ منگوائیں',
      'کسان سے سیدھا آپ کے گھر',
      'ہول سیل ریٹ پر تازہ مال',
    ],
    presets: {
      en: {
        shopName: 'Kisan Fresh Fruits & Sabzi Mandi',
        headline: 'Farm-Fresh Seasonal Basket Deal',
        subHeadline: 'Direct Mandi Rates · Multan Chaunsa Mangoes & Daily Vegetables',
        priceTag: 'Rs. 990',
        oldPrice: 'Rs. 1,400',
        badgeText: 'MANDI RATE',
        address: 'Main Sabzi Mandi / DHA Gate, Multan',
        voiceScript:
          'Get farm-fresh seasonal fruits and crisp daily vegetables straight from the mandi at wholesale rates with Kisan Fresh delivery.',
      },
      ur: {
        shopName: 'کسان فریش پھل اور سبزی منڈی',
        headline: 'باغ کے تازہ پھل اور سبزی منڈی ریٹ پر',
        subHeadline: 'ملتان کے میٹھے آم، سیب اور روزانہ کی تازہ سبزیاں · فری ڈلیوری',
        priceTag: 'Rs. 990',
        oldPrice: 'Rs. 1,400',
        badgeText: 'تازہ منڈی ریٹ',
        address: 'مین فروٹ اینڈ سبزی منڈی، ملتان',
        voiceScript:
          'کسان فریش سے حاصل کریں باغ کے میٹھے آم، تازہ پھل اور سبزیاں روزانہ کے منڈی ریٹ پر اور گھر بیٹھے فری ڈلیوری پائیں!',
      },
      roman: {
        shopName: 'Kisan Fresh Fruits & Sabzi',
        headline: 'Taaza Phal Aur Sabzi Seedha Mandi Rate',
        subHeadline: 'Meethay Aam + Daily Taaza Sabziyan · Free Home Delivery',
        priceTag: 'Rs. 990',
        oldPrice: 'Rs. 1,400',
        badgeText: 'FRESH MANDI',
        address: 'Main Sabzi Mandi, Multan',
        voiceScript:
          'Kisan Fresh par payein baagh ke meethay aam, taaza phal aur rozana ki sabzi mandi rate par! Abhi WhatsApp par basket order karein!',
      },
    },
  },
  {
    id: 'bookstore',
    label: 'Bookstore & Stationery',
    urduLabel: 'بک اسٹور اور اسٹیشنری',
    shortLabel: 'Bookstore',
    defaultThemeId: 'pearl-minimal',
    defaultBadgeStyle: 'crimson',
    defaultImageUrl: BOOKSTORE_SVG,
    urduQuickPhrases: [
      'اسکول اور کالج کتب دستیاب',
      'نیا تعلیمی سال 20% ڈسکاؤنٹ',
      'رجسٹر، قلم اور اسٹیشنری سیل',
      'اسکول بیگز اور یونیفارم',
      'کمپلیٹ کورس بکس سیٹ',
      'فوٹو کاپی اور پرنٹنگ سروس',
    ],
    presets: {
      en: {
        shopName: 'Ilm Kitab Ghar & Stationery',
        headline: 'Back-to-School Books & Stationery Sale',
        subHeadline: 'All Board Textbooks · Registers · Art Supplies · School Bags',
        priceTag: '20% OFF',
        oldPrice: 'Full MRP',
        badgeText: 'NEW SESSION',
        address: 'Urdu Bazaar, Main Road, Lahore',
        voiceScript:
          'Gear up for the new school session at Ilm Kitab Ghar! Save 20 percent on complete textbook sets, notebooks, and branded stationery.',
      },
      ur: {
        shopName: 'علم کتاب گھر اینڈ اسٹیشنری مارٹ',
        headline: 'نیا تعلیمی سال — کتب اور اسٹیشنری سیل',
        subHeadline: 'تمام اسکول و کالج کتب · رجسٹر · اسکول بیگز اور آرٹ سامان 20% آف',
        priceTag: '20% رعایت',
        oldPrice: 'مکمل قیمت',
        badgeText: 'نیا سیشن',
        address: 'اردو بازار، مین روڈ، لاہور',
        voiceScript:
          'علم کتاب گھر پر اسکول اور کالج کی تمام کتابیں، رجسٹر اور اسٹیشنری دستیاب ہے شاندار 20 فیصد رعایت کے ساتھ!',
      },
      roman: {
        shopName: 'Ilm Kitab Ghar & Stationery',
        headline: 'School Books & Stationery Par 20% Off',
        subHeadline: 'All Board Textbooks · Registers · School Bags & Uniforms',
        priceTag: '20% OFF',
        oldPrice: 'Full Price',
        badgeText: 'BACK TO SCHOOL',
        address: 'Urdu Bazaar, Main Road, Lahore',
        voiceScript:
          'Ilm Kitab Ghar par naye school session ki tamaam kitabein, registers aur stationery 20 percent discount par dastiyab hain!',
      },
    },
  },
  {
    id: 'gym',
    label: 'Gym & Fitness',
    urduLabel: 'جم اینڈ فٹنس',
    shortLabel: 'Gym',
    defaultThemeId: 'neon-cyber',
    defaultBadgeStyle: 'neon',
    defaultImageUrl: GYM_SVG,
    urduQuickPhrases: [
      'رجسٹریشن فیس بالکل فری',
      '3 ماہ کی ممبرشپ پر 1 ماہ مفت',
      'ویٹ لاس اور باڈی بلڈنگ',
      'مکمل اے سی اور جدید مشینیں',
      'ماہر فٹنس ٹرینر موجود',
      'آج ہی جوائن کریں',
    ],
    presets: {
      en: {
        shopName: 'Iron Club Gym & Fitness Arena',
        headline: 'Zero Admission Fee · Fit Transformation',
        subHeadline: 'Imported Cardio & Weights · Certified Trainers · AC Arena',
        priceTag: 'Rs. 2,500/mo',
        oldPrice: 'Rs. 4,500/mo',
        badgeText: 'FREE ADMISSION',
        address: 'Civic Centre, Johar Town, Lahore',
        voiceScript:
          'Transform your body at Iron Club Gym and Fitness Arena! Join this week with zero admission fee, AC workout halls, and certified trainers.',
      },
      ur: {
        shopName: 'آئرن کلب جم اینڈ فٹنس ایرینا',
        headline: 'داخلہ فیس بالکل معاف — فٹنس آفر',
        subHeadline: 'جدید مشینیں · اے سی ہال · ویٹ لاس اور باڈی بلڈنگ ٹرینر موجود',
        priceTag: 'Rs. 2,500/mo',
        oldPrice: 'Rs. 4,500/mo',
        badgeText: 'فری داخلہ',
        address: 'سوک سینٹر، جوہر ٹاؤن، لاہور',
        voiceScript:
          'آئرن کلب جم جوائن کریں بغیر کسی داخلہ فیس کے! جدید کارڈیو مشینیں، اے سی ہال اور تجربہ کار ٹرینرز آپ کے منتظر ہیں۔',
      },
      roman: {
        shopName: 'Iron Club Gym & Fitness',
        headline: 'Admission Fee Bilkul Free — Join Today!',
        subHeadline: 'Imported Gym Machines · AC Hall · Weight Loss & Bodybuilding',
        priceTag: 'Rs. 2,500/mo',
        oldPrice: 'Rs. 4,500/mo',
        badgeText: 'ZERO ADMISSION',
        address: 'Civic Centre, Johar Town, Lahore',
        voiceScript:
          'Apni fitness shuru karein Iron Club Gym mein! Iss haftay admission fee bilkul free aur mahana fee sirf 2500 rupay!',
      },
    },
  },
  {
    id: 'travel',
    label: 'Travel & Visa Agency',
    urduLabel: 'ٹریول ایجنسی',
    shortLabel: 'Travel',
    defaultThemeId: 'royal-emerald',
    defaultBadgeStyle: 'gold',
    defaultImageUrl: TRAVEL_SVG,
    urduQuickPhrases: [
      'عمرہ پیکج 21 دن اسپیشل',
      'دبئی، سعودیہ اور قطر ورک ویزا',
      'حرم شریف کے قریب ہوٹل',
      'سستے انٹرنیشنل ایئر ٹکٹ',
      'مکمل ٹرانسپورٹ اور زیارات',
      'تیز ترین ویزا پراسیسنگ',
    ],
    presets: {
      en: {
        shopName: 'Safar-e-Noor Travels & Tours',
        headline: '21-Day Umrah & Dubai Visa Package',
        subHeadline: 'Return Air Ticket · Near-Haram Hotel · Transport & Ziyarat',
        priceTag: 'Rs. 215,000',
        oldPrice: 'Rs. 250,000',
        badgeText: 'UMRAH SPECIAL',
        address: 'Blue Area, Jinnah Avenue, Islamabad',
        voiceScript:
          'Plan a blessed journey with Safar-e-Noor Travels! Book our all-inclusive 21-day Umrah package or fast-track Dubai and Saudi visa today.',
      },
      ur: {
        shopName: 'سفرِ نور ٹریولز اینڈ ٹورز',
        headline: '21 دن عمرہ پیکج اور دبئی ویزا آفر',
        subHeadline: 'ریٹرن ٹکٹ · حرم شریف کے قریب ہوٹل · ٹرانسپورٹ اور مکمل زیارات',
        priceTag: 'Rs. 215,000',
        oldPrice: 'Rs. 250,000',
        badgeText: 'عمرہ پیکج',
        address: 'بلیو ایریا، جناح ایونیو، اسلام آباد',
        voiceScript:
          'سفرِ نور ٹریولز کے ساتھ عمرہ کی سعادت حاصل کریں مکمل سہولیات، قریبی ہوٹل اور ریٹرن ٹکٹ کے ساتھ۔ آج ہی بکنگ کروائیں!',
      },
      roman: {
        shopName: 'Safar-e-Noor Travels & Tours',
        headline: '21 Din Umrah Package & Dubai Visa Deal',
        subHeadline: 'Return Ticket · Near Haram Hotel · Transport & Ziyarat',
        priceTag: 'Rs. 215,000',
        oldPrice: 'Rs. 250,000',
        badgeText: 'UMRAH DEAL',
        address: 'Blue Area, Jinnah Avenue, Islamabad',
        voiceScript:
          'Safar-e-Noor Travels ke saath apna Umrah aur Dubai visa package book karwayein! Haram Shareef ke qareeb hotel aur complete guidance.',
      },
    },
  },
  {
    id: 'custom',
    label: 'Custom / Any Shop',
    urduLabel: 'اپنی مرضی کی دکان',
    shortLabel: 'Custom Shop',
    defaultThemeId: 'plum-majesty',
    defaultBadgeStyle: 'gold',
    defaultImageUrl: CUSTOM_SVG,
    urduQuickPhrases: [
      'بمپر گرینڈ سیل آفر',
      'نیا اسٹاک اور اسپیشل ڈسکاؤنٹ',
      'آج ہی تشریف لائیں',
      'معیار ہماری پہچان ہے',
      'فری ہوم ڈلیوری دستیاب',
      'واٹس ایپ پر آرڈر کریں',
    ],
    presets: {
      en: {
        shopName: 'Your Business Name Here',
        headline: 'Grand Opening & Mega Sale',
        subHeadline: 'Top Quality Products · Special Customer Discount · Order on WhatsApp',
        priceTag: 'Rs. 1,999',
        oldPrice: 'Rs. 2,999',
        badgeText: 'GRAND OFFER',
        address: 'Main Market, Your City, Pakistan',
        voiceScript:
          'Welcome to our store! Visit us today for unbeatable prices, top quality products, and special festive discounts across all items.',
      },
      ur: {
        shopName: 'آپ کی دکان کا نام یہاں لکھیں',
        headline: 'شاندار گرینڈ سیل اور خصوصی آفر',
        subHeadline: 'اعلیٰ معیار کی اشیاء · مناسب قیمت · پورے شہر میں ڈلیوری دستیاب',
        priceTag: 'Rs. 1,999',
        oldPrice: 'Rs. 2,999',
        badgeText: 'خصوصی آفر',
        address: 'مین مارکیٹ، آپ کا شہر، پاکستان',
        voiceScript:
          'ہماری دکان پر خوش آمدید! بہترین کوالٹی اور شاندار ڈسکاؤنٹ آفرز سے فائدہ اٹھانے کے لیے آج ہی تشریف لائیں یا واٹس ایپ کریں۔',
      },
      roman: {
        shopName: 'Apni Dukaan Ka Naam Likhein',
        headline: 'Shandaar Grand Sale & Bumper Offer',
        subHeadline: 'Behtareen Quality · Munasib Qeemat · WhatsApp Order',
        priceTag: 'Rs. 1,999',
        oldPrice: 'Rs. 2,999',
        badgeText: 'GRAND SALE',
        address: 'Main Market, Aap Ka Shehar, Pakistan',
        voiceScript:
          'Hamari dukaan par khush aamdeed! Behtareen quality aur bumper discount offer se faida uthane ke liye abhi WhatsApp par rabta karein!',
      },
    },
  },
];
