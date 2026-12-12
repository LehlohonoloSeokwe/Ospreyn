import React, { useState } from 'react';
import { PHOTOS, PlateKind, uploadFor, creditLine, isUploadPath } from '../content/photos';

/** A navy illustration shown while a slot has no photograph. Pure SVG, so it costs nothing to load. */
const Plate: React.FC<{ kind: PlateKind }> = ({ kind }) => {
  const ink = '#0b1d3b';
  const mid = '#16305a';
  const far = '#27467a';
  let scene: React.ReactNode;
  switch (kind) {
    case 'port':
      scene = (<>
        <rect x="0" y="640" width="1600" height="260" fill={ink} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <rect key={i} x={80 + i * 150} y={600 - (i % 3) * 36} width="118" height={40 + (i % 3) * 36} fill={i % 2 ? far : mid} />)}
        {[330, 900, 1280].map((x) => <g key={x} fill="none" stroke={far} strokeWidth="12"><path d={`M${x} 640V230H${x + 220}V640`} /><path d={`M${x - 160} 230H${x + 360}`} /><path d={`M${x + 90} 230V400`} /></g>)}
      </>);
      break;
    case 'mine':
      scene = (<>
        <path d="M0 700 L280 560 L520 650 L820 520 L1160 640 L1600 560 V900 H0Z" fill={mid} />
        <rect x="0" y="720" width="1600" height="180" fill={ink} />
        <g fill="none" stroke={far} strokeWidth="14"><path d="M1040 720 L1100 300 L1160 720" /><path d="M1060 560H1140M1070 440H1130" /><circle cx="1100" cy="290" r="34" /></g>
      </>);
      break;
    case 'bank':
      scene = (<>
        <rect x="0" y="720" width="1600" height="180" fill={ink} />
        <path d="M520 420 L800 290 L1080 420Z" fill={mid} />
        <rect x="520" y="430" width="560" height="26" fill={mid} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={560 + i * 100} y="470" width="48" height="250" fill={far} />)}
        <rect x="500" y="720" width="600" height="30" fill={mid} />
      </>);
      break;
    case 'retail':
      scene = (<>
        <rect x="0" y="700" width="1600" height="200" fill={ink} />
        {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={120 + i * 240} y={460 - (i % 2) * 40} width="200" height={240 + (i % 2) * 40} fill={i % 2 ? mid : far} /><rect x={120 + i * 240} y={450 - (i % 2) * 40} width="200" height="26" fill={ink} /></g>)}
      </>);
      break;
    case 'tech':
      scene = (<>
        <rect x="0" y="740" width="1600" height="160" fill={ink} />
        <g fill="none" stroke={far} strokeWidth="10"><path d="M800 740 L800 220 M720 740 L800 220 L880 740 M740 600H860 M760 460H840" /><path d="M690 300 Q800 190 910 300" /><path d="M630 340 Q800 150 970 340" /></g>
        <path d="M0 700 L400 600 L760 700 L1200 590 L1600 690 V900 H0Z" fill={mid} opacity=".7" />
      </>);
      break;
    case 'energy':
      scene = (<>
        <rect x="0" y="740" width="1600" height="160" fill={ink} />
        {[260, 800, 1340].map((x) => <g key={x} fill="none" stroke={far} strokeWidth="10"><path d={`M${x} 740 L${x + 40} 250 L${x + 80} 740 M${x - 80} 330H${x + 200} M${x - 50} 420H${x + 170}`} /></g>)}
        <path d="M-40 360 Q 400 470 800 380 T 1640 370" fill="none" stroke={far} strokeWidth="4" />
        <path d="M-40 450 Q 400 560 800 470 T 1640 460" fill="none" stroke={far} strokeWidth="4" />
      </>);
      break;
    case 'gov':
      scene = (<>
        <rect x="0" y="740" width="1600" height="160" fill={ink} />
        <rect x="430" y="540" width="740" height="200" fill={mid} />
        <path d="M740 540 Q800 380 860 540Z" fill={far} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={470 + i * 100} y="560" width="40" height="170" fill={far} />)}
        <rect x="396" y="730" width="808" height="24" fill={far} />
      </>);
      break;
    case 'markets':
      scene = (<>
        <rect x="0" y="740" width="1600" height="160" fill={ink} />
        <polyline points="80,640 280,560 440,600 640,430 820,500 1020,330 1220,400 1480,230" fill="none" stroke={far} strokeWidth="10" />
        {[200, 480, 760, 1040, 1320].map((x, i) => <rect key={x} x={x} y={600 - i * 45} width="60" height={140 + i * 45} fill={i % 2 ? far : mid} />)}
      </>);
      break;
    case 'city':
      scene = (<>
        <path d="M0 560 L240 420 L420 500 L640 380 L820 470 L1000 400 L1200 520 V900 H0Z" fill={mid} opacity=".8" />
        <rect x="0" y="740" width="1600" height="160" fill={ink} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={700 + i * 100} y={560 - ((i * 53) % 130)} width="72" height={180 + ((i * 53) % 130)} fill={i % 2 ? far : mid} />)}
      </>);
      break;
    default:
      scene = (<>
        <rect x="0" y="760" width="1600" height="140" fill={ink} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <rect key={i} x={120 + i * 112} y={470 - ((i * 97) % 260)} width={70 + (i % 3) * 14} height={290 + ((i * 97) % 260)} fill={i % 2 ? far : mid} />)}
      </>);
  }
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`sky-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#08112a" />
          <stop offset=".7" stopColor="#1b3a6b" />
          <stop offset="1" stopColor="#3a5e92" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#sky-${kind})`} />
      <circle cx="1240" cy="260" r="64" fill="#b08a4a" opacity=".55" />
      {scene}
    </svg>
  );
};

interface PhotoProps {
  /** A slot id from content/photos.ts, or an uploaded picture path such as /uploads/photo.jpg. */
  slot: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  alt?: string;
  /** Credit line shown on the picture, for uploaded photos. */
  credit?: string;
}

/**
 * Responsive, lazy-loaded editorial photograph. Order of preference:
 * 1. a picture uploaded in the admin page, 2. a built WebP in public/images, 3. the illustration plate.
 */
const PhotoInner: React.FC<PhotoProps> = ({ slot, className = '', sizes = '100vw', priority = false, alt, credit }) => {
  const direct = isUploadPath(slot);
  const def = direct ? PHOTOS['johannesburg-skyline'] : (PHOTOS[slot] ?? PHOTOS['johannesburg-skyline']);
  const upload = direct ? { image: slot, alt: undefined, source: 'x', photographer: undefined } : uploadFor(slot);
  const [stage, setStage] = useState<'upload' | 'file' | 'none'>(upload ? 'upload' : 'file');
  const [loaded, setLoaded] = useState(false);
  const base = `${import.meta.env.BASE_URL}images/${def.file}`;
  const text = alt ?? upload?.alt ?? (direct ? '' : def.alt);
  const creditText = credit ?? (upload && !direct ? creditLine(upload) : '');
  const common = {
    alt: '',
    loading: (priority ? 'eager' : 'lazy') as 'eager' | 'lazy',
    fetchPriority: (priority ? 'high' : 'auto') as 'high' | 'auto',
    decoding: 'async' as const,
    onLoad: () => setLoaded(true),
    style: { objectPosition: def.position ?? '50% 50%' },
    className: `absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`,
  };
  return (
    <div className={`${className.includes('absolute') ? '' : 'relative'} overflow-hidden bg-slate-900 ${className}`} role={loaded ? 'img' : undefined} aria-label={loaded ? text : undefined} aria-hidden={loaded ? undefined : true}>
      <Plate kind={def.plate} />
      {stage === 'upload' && upload?.image && (
        <img src={upload.image} {...common} onError={() => { setLoaded(false); setStage('file'); }} />
      )}
      {stage === 'file' && (
        <picture>
          <source type="image/webp" srcSet={`${base}-800.webp 800w, ${base}-1600.webp 1600w`} sizes={sizes} />
          <img src={`${base}-1600.webp`} {...common} onError={() => setStage('none')} />
        </picture>
      )}
      {loaded && creditText && (
        <span className="absolute bottom-0 right-0 bg-black/55 px-2 py-0.5 text-[10px] text-white/90">Photo: {creditText}</span>
      )}
    </div>
  );
};

export const Photo: React.FC<PhotoProps> = (props) => <PhotoInner key={props.slot} {...props} />;
