import type { ToolSummary } from './api';

export interface ToolTheme {
  slug: string;
  badge: string;
  cardDescription: string;
  tags: string;
  iconColor: string;
  iconBg: string;
  badgeClass: string;
  buttonClass: string;
  glowClass: string;
  accentHex: string;
  filterKey: string;
}

export const TOOL_THEMES: Record<string, ToolTheme> = {
  'image-compressor': {
    slug: 'image-compressor',
    badge: 'Browser-Based',
    cardDescription: 'Compress JPG, PNG & WebP with quality slider, batch upload, and instant ZIP download.',
    tags: 'Batch Upload  •  WebP Supported',
    iconColor: 'text-emerald-400',
    iconBg: 'bg-emerald-500/10 border-emerald-500/20',
    badgeClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
    buttonClass: 'bg-[#34D399] hover:bg-[#10B981] text-[#052E16] shadow-[0_0_20px_rgba(52,211,153,0.2)]',
    glowClass: 'hover:border-emerald-500/35 hover:shadow-[0_8px_30px_rgba(16,185,129,0.10)]',
    accentHex: '#10B981',
    filterKey: 'images',
  },
  'pdf-compressor': {
    slug: 'pdf-compressor',
    badge: 'Private & Fast',
    cardDescription: 'Reduce PDF size with Low, Medium, or High levels inside your browser.',
    tags: '100% Local  •  High Compression',
    iconColor: 'text-orange-400',
    iconBg: 'bg-orange-500/10 border-orange-500/20',
    badgeClass: 'bg-orange-500/10 text-orange-400 border-orange-500/25',
    buttonClass: 'bg-[#FF5A36] hover:bg-[#F97316] text-white shadow-[0_0_20px_rgba(249,115,22,0.22)]',
    glowClass: 'hover:border-orange-500/35 hover:shadow-[0_8px_30px_rgba(249,115,22,0.10)]',
    accentHex: '#F97316',
    filterKey: 'pdf',
  },
  'qr-code-generator': {
    slug: 'qr-code-generator',
    badge: 'Customizable',
    cardDescription: 'Create URL, WiFi, SMS, text, phone & email QR codes. Custom colors & SVG export.',
    tags: 'SVG / PNG  •  Custom Colors',
    iconColor: 'text-indigo-400',
    iconBg: 'bg-indigo-500/10 border-indigo-500/20',
    badgeClass: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25',
    buttonClass: 'bg-[#6366F1] hover:bg-[#4F46E5] text-white shadow-[0_0_20px_rgba(99,102,241,0.25)]',
    glowClass: 'hover:border-indigo-500/35 hover:shadow-[0_8px_30px_rgba(99,102,241,0.10)]',
    accentHex: '#6366F1',
    filterKey: 'generators',
  },
  'word-counter': {
    slug: 'word-counter',
    badge: 'Instant',
    cardDescription: 'Words, characters, reading time, sentences, paragraphs, and keyword density instantly.',
    tags: 'Keyword Density  •  Stats',
    iconColor: 'text-sky-400',
    iconBg: 'bg-sky-500/10 border-sky-500/20',
    badgeClass: 'bg-sky-500/10 text-sky-400 border-sky-500/25',
    buttonClass: 'bg-[#0EA5E9] hover:bg-[#0284C7] text-white shadow-[0_0_20px_rgba(14,165,233,0.25)]',
    glowClass: 'hover:border-sky-500/35 hover:shadow-[0_8px_30px_rgba(56,189,248,0.10)]',
    accentHex: '#38BDF8',
    filterKey: 'text-tools',
  },
  'age-calculator': {
    slug: 'age-calculator',
    badge: 'Precise',
    cardDescription: 'Exact age in years, months, and days, plus next birthday countdown.',
    tags: 'Countdown  •  Exact Age',
    iconColor: 'text-amber-400',
    iconBg: 'bg-amber-500/10 border-amber-500/20',
    badgeClass: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
    buttonClass: 'bg-[#FACC15] hover:bg-[#EAB308] text-[#1C1917] shadow-[0_0_20px_rgba(250,204,21,0.22)]',
    glowClass: 'hover:border-amber-500/35 hover:shadow-[0_8px_30px_rgba(245,158,11,0.10)]',
    accentHex: '#F59E0B',
    filterKey: 'calculators',
  },
  'currency-converter': {
    slug: 'currency-converter',
    badge: 'Live Rates',
    cardDescription: 'Convert 150+ currencies with live mid-market rates. Pinned quick pairs.',
    tags: '150+ Currencies  •  Live Rates',
    iconColor: 'text-emerald-400',
    iconBg: 'bg-emerald-500/10 border-emerald-500/20',
    badgeClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
    buttonClass: 'bg-[#34D399] hover:bg-[#10B981] text-[#052E16] shadow-[0_0_20px_rgba(52,211,153,0.2)]',
    glowClass: 'hover:border-emerald-500/35 hover:shadow-[0_8px_30px_rgba(34,197,94,0.10)]',
    accentHex: '#22C55E',
    filterKey: 'converters',
  },
};

export const FALLBACK_TOOLS: ToolSummary[] = [
  {
    slug: 'image-compressor',
    title: 'Image Compressor',
    shortDescription: 'Shrink JPG, PNG and WebP images in your browser.',
    icon: 'ImageDown',
    category: 'file-tools',
    keywords: ['image compressor', 'jpg', 'png', 'webp', 'compress image'],
  },
  {
    slug: 'pdf-compressor',
    title: 'PDF Compressor',
    shortDescription: 'Make PDF files smaller for email and uploads.',
    icon: 'FileDown',
    category: 'file-tools',
    keywords: ['pdf compressor', 'reduce pdf size', 'shrink pdf'],
  },
  {
    slug: 'qr-code-generator',
    title: 'QR Code Generator',
    shortDescription: 'Create QR codes for links, WiFi, text and more.',
    icon: 'QrCode',
    category: 'generators',
    keywords: ['qr code', 'wifi qr', 'svg qr', 'png qr'],
  },
  {
    slug: 'word-counter',
    title: 'Word Counter',
    shortDescription: 'Count words, characters, sentences and reading time.',
    icon: 'Type',
    category: 'text-tools',
    keywords: ['word counter', 'character counter', 'reading time', 'keyword density'],
  },
  {
    slug: 'age-calculator',
    title: 'Age Calculator',
    shortDescription: 'Find your exact age and next birthday countdown.',
    icon: 'CalendarClock',
    category: 'calculators',
    keywords: ['age calculator', 'date of birth', 'birthday countdown'],
  },
  {
    slug: 'currency-converter',
    title: 'Currency Converter',
    shortDescription: 'Convert 150+ currencies with live rates.',
    icon: 'ArrowLeftRight',
    category: 'converters',
    keywords: ['currency converter', 'usd to pkr', 'exchange rate', 'live rates'],
  },
];

export const FILTER_PILLS = [
  { id: 'all', label: 'All Tools' },
  { id: 'images', label: 'Images' },
  { id: 'pdf', label: 'PDF' },
  { id: 'converters', label: 'Converters' },
  { id: 'calculators', label: 'Calculators' },
  { id: 'text-tools', label: 'Text Tools' },
] as const;
