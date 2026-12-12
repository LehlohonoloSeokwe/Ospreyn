/**
 * Photography manifest. Every editorial image on the site is a "slot" below.
 *
 * A slot's photo lives at public/images/<file>-800.webp and <file>-1600.webp (made by
 * `npm run photos:build` from photo-originals/<file>.jpg). Until a photo exists the site shows
 * a navy illustration plate for that slot, so a missing file never breaks the layout.
 *
 * Only add a photo after its licence has been checked, and record it in photo-credits.json
 * (see ASSET-ATTRIBUTION.md).
 */
import { parse } from 'yaml';
import photosRaw from '../../content/photos.yml?raw';

export type PlateKind =
  | 'skyline' | 'city' | 'port' | 'mine' | 'bank' | 'retail' | 'tech' | 'energy' | 'gov' | 'markets';

export interface PhotoSlot {
  id: string;
  file: string;
  plate: PlateKind;
  /** Describes the photograph that belongs in this slot; used as alt text once it is present. */
  alt: string;
  /** CSS object-position for cropping. */
  position?: string;
}

export const PHOTOS: Record<string, PhotoSlot> = {
  'johannesburg-skyline': { id: 'johannesburg-skyline', file: 'johannesburg-skyline', plate: 'skyline', alt: 'The Johannesburg skyline over the financial district', position: '50% 55%' },
  'cape-town-cbd': { id: 'cape-town-cbd', file: 'cape-town-cbd', plate: 'city', alt: 'Cape Town’s central business district below Table Mountain', position: '50% 50%' },
  'port-container-terminal': { id: 'port-container-terminal', file: 'port-container-terminal', plate: 'port', alt: 'Container cranes and stacked containers at a South African port terminal' },
  'mining-operations': { id: 'mining-operations', file: 'mining-operations', plate: 'mine', alt: 'Mining operations and industrial plant in southern Africa' },
  'banking-finance': { id: 'banking-finance', file: 'banking-finance', plate: 'bank', alt: 'A bank and financial institution building in a South African city' },
  'retail-street': { id: 'retail-street', file: 'retail-street', plate: 'retail', alt: 'Shoppers and retail trade on a South African street' },
  'ict-technology': { id: 'ict-technology', file: 'ict-technology', plate: 'tech', alt: 'Telecommunications and information technology infrastructure' },
  'energy-grid': { id: 'energy-grid', file: 'energy-grid', plate: 'energy', alt: 'Electricity transmission lines and power infrastructure' },
  'government-institutions': { id: 'government-institutions', file: 'government-institutions', plate: 'gov', alt: 'A government building representing public institutions and policy' },
  'markets-trading': { id: 'markets-trading', file: 'markets-trading', plate: 'markets', alt: 'Financial markets and currency trading' },
};

export const SECTOR_PHOTO: Record<string, string> = {
  banking: 'banking-finance',
  mining: 'mining-operations',
  retail: 'retail-street',
  telecoms: 'ict-technology',
};

export const INDICATOR_PHOTO: Record<string, string> = {
  gdp: 'johannesburg-skyline',
  inflation: 'retail-street',
  'interest-rates': 'banking-finance',
  unemployment: 'cape-town-cbd',
  rand: 'markets-trading',
  debt: 'government-institutions',
};

/** Picks a slot for an article: an explicit `image` front-matter value wins, then keywords in the topic and title. */
export function photoForArticle(a: { image?: string; topic: string; title: string }): string {
  if (isUploadPath(a.image)) return a.image;
  if (a.image && PHOTOS[a.image]) return a.image;
  const t = `${a.topic} ${a.title}`.toLowerCase();
  if (/defence|sandf|military/.test(t)) return 'government-institutions';
  if (/rand|currency|oil|petrol/.test(t)) return 'markets-trading';
  if (/fatf|grey list|aml|regulat|bank/.test(t)) return 'banking-finance';
  if (/debt|rebas|gdp|fiscal|budget/.test(t)) return 'johannesburg-skyline';
  if (/transnet|freight|port|logistic/.test(t)) return 'port-container-terminal';
  if (/mining|mineral/.test(t)) return 'mining-operations';
  if (/pension|retirement/.test(t)) return 'cape-town-cbd';
  return 'johannesburg-skyline';
}

/** A photo uploaded in the admin page (content/photos.yml). */
export interface UploadedPhoto {
  image?: string;
  alt?: string;
  source?: string;
  photographer?: string;
  pageUrl?: string;
}

const UPLOADS = (parse(photosRaw) ?? {}) as Record<string, UploadedPhoto>;

/** An upload is used only when it has an image and its source has been chosen, so every photo is traceable. */
export function uploadFor(slot: string): UploadedPhoto | null {
  const u = UPLOADS[slot];
  return u && u.image && u.source ? u : null;
}

export const creditLine = (u: UploadedPhoto): string =>
  [u.photographer, u.source && !/^own/i.test(u.source) ? u.source : null].filter(Boolean).join(' / ');

/** An article can carry its own uploaded picture (a path such as /uploads/photo.jpg). */
export const isUploadPath = (v?: string): v is string => !!v && (v.startsWith('/') || v.startsWith('http'));

export const articleAlt = (a: { imageAlt?: string; title: string }) => a.imageAlt || undefined;
