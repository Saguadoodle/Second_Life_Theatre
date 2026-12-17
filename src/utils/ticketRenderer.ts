import type { MusicalProduction, PlaybillData } from '../types/playbill';

export type TicketLayoutId = 'proscenium' | 'cinema' | 'bookplate';
export type TicketPaletteId = 'oxblood' | 'noir' | 'umber' | 'vellum' | 'plum';

export interface TicketLayoutMeta {
  id: TicketLayoutId;
  name: string;
  subtitle: string;
}

export interface TicketPalette {
  id: TicketPaletteId;
  name: string;
  englishName: string;
  isLight: boolean;
  swatchPrimary: string;
  swatchAccent: string;
  bgTop: string;
  bgMid: string;
  bgBottom: string;
  vignetteEdge: string;
  ink: string;
  subInk: string;
  muted: string;
  accent: string;
  accentSoft: string;
  border: string;
  borderFine: string;
  cardBg: string;
  sealBg: string;
  sealInk: string;
  stampColor: string;
  notchBg: string;
  filmRail: string;
  sprocket: string;
  glow: string;
  curtainDark: string;
  curtainMid: string;
  useDuskSky: boolean;
}

export interface TicketAssetPack {
  duskSky: HTMLImageElement | null;
  titleV: HTMLImageElement | null;
  titleChars: HTMLImageElement | null;
  troupeCalligraphy: HTMLImageElement | null;
  fourSeasonsH: HTMLImageElement | null;
}

export const TICKET_LAYOUTS: TicketLayoutMeta[] = [
  {
    id: 'proscenium',
    name: '歌剧大幕',
    subtitle: '拱门帷幔 · 雕版剧目徽章',
  },
  {
    id: 'cinema',
    name: '35mm 胶片',
    subtitle: '胶片线刻画框 · 竖排书法',
  },
  {
    id: 'bookplate',
    name: '活版藏书票',
    subtitle: '切角装饰艺术 · 典藏副券',
  },
];

export const TICKET_PALETTES: TicketPalette[] = [
  {
    id: 'oxblood',
    name: '暮红丝绒',
    englishName: 'Smoked Oxblood',
    isLight: false,
    swatchPrimary: '#2D0D12',
    swatchAccent: '#CAA978',
    bgTop: '#130608',
    bgMid: '#2A0C11',
    bgBottom: '#0D0406',
    vignetteEdge: 'rgba(6, 2, 3, 0.56)',
    ink: '#EFE6D8',
    subInk: 'rgba(239, 230, 216, 0.78)',
    muted: 'rgba(220, 203, 184, 0.54)',
    accent: '#C9A776',
    accentSoft: 'rgba(201, 167, 118, 0.12)',
    border: 'rgba(201, 167, 118, 0.52)',
    borderFine: 'rgba(201, 167, 118, 0.24)',
    cardBg: 'rgba(13, 4, 6, 0.52)',
    sealBg: '#461017',
    sealInk: '#E7CFA4',
    stampColor: '#D6A87C',
    notchBg: '#080304',
    filmRail: '#090405',
    sprocket: '#32191C',
    glow: 'rgba(168, 86, 62, 0.16)',
    curtainDark: '#160407',
    curtainMid: '#2E0A10',
    useDuskSky: true,
  },
  {
    id: 'noir',
    name: '黑胶夜幕',
    englishName: 'Obsidian Noir',
    isLight: false,
    swatchPrimary: '#171519',
    swatchAccent: '#D1BE9B',
    bgTop: '#0D0C0E',
    bgMid: '#18161B',
    bgBottom: '#0A090B',
    vignetteEdge: 'rgba(4, 3, 5, 0.62)',
    ink: '#EDE8E0',
    subInk: 'rgba(237, 232, 224, 0.76)',
    muted: 'rgba(210, 202, 190, 0.52)',
    accent: '#D1BE9B',
    accentSoft: 'rgba(209, 190, 155, 0.1)',
    border: 'rgba(209, 190, 155, 0.48)',
    borderFine: 'rgba(209, 190, 155, 0.22)',
    cardBg: 'rgba(9, 8, 11, 0.62)',
    sealBg: '#252126',
    sealInk: '#E3D3B5',
    stampColor: '#D9C29C',
    notchBg: '#060507',
    filmRail: '#070608',
    sprocket: '#2B282E',
    glow: 'rgba(216, 194, 154, 0.11)',
    curtainDark: '#0A090C',
    curtainMid: '#1C1920',
    useDuskSky: false,
  },
  {
    id: 'umber',
    name: '沉木焦糖',
    englishName: 'Smoked Umber',
    isLight: false,
    swatchPrimary: '#2A1D16',
    swatchAccent: '#CFA77A',
    bgTop: '#160F0C',
    bgMid: '#291C15',
    bgBottom: '#100B08',
    vignetteEdge: 'rgba(8, 5, 3, 0.58)',
    ink: '#F0E6D7',
    subInk: 'rgba(240, 230, 215, 0.78)',
    muted: 'rgba(218, 198, 176, 0.54)',
    accent: '#CFA77A',
    accentSoft: 'rgba(207, 167, 122, 0.12)',
    border: 'rgba(207, 167, 122, 0.52)',
    borderFine: 'rgba(207, 167, 122, 0.24)',
    cardBg: 'rgba(15, 10, 7, 0.54)',
    sealBg: '#41281D',
    sealInk: '#EAD0AE',
    stampColor: '#DCB183',
    notchBg: '#0A0605',
    filmRail: '#0C0806',
    sprocket: '#38271E',
    glow: 'rgba(196, 144, 92, 0.15)',
    curtainDark: '#170E0A',
    curtainMid: '#312018',
    useDuskSky: false,
  },
  {
    id: 'plum',
    name: '雾霾绛梅',
    englishName: 'Dusk Plum',
    isLight: false,
    swatchPrimary: '#291923',
    swatchAccent: '#CCA49B',
    bgTop: '#160E14',
    bgMid: '#291A24',
    bgBottom: '#100A0F',
    vignetteEdge: 'rgba(8, 4, 7, 0.6)',
    ink: '#EFE5E2',
    subInk: 'rgba(239, 229, 226, 0.78)',
    muted: 'rgba(214, 194, 190, 0.54)',
    accent: '#CFA59C',
    accentSoft: 'rgba(207, 165, 156, 0.12)',
    border: 'rgba(207, 165, 156, 0.5)',
    borderFine: 'rgba(207, 165, 156, 0.24)',
    cardBg: 'rgba(14, 8, 13, 0.54)',
    sealBg: '#442232',
    sealInk: '#EBD0C9',
    stampColor: '#D9AFA5',
    notchBg: '#090508',
    filmRail: '#0B070A',
    sprocket: '#372330',
    glow: 'rgba(188, 126, 126, 0.14)',
    curtainDark: '#170C13',
    curtainMid: '#301C28',
    useDuskSky: false,
  },
  {
    id: 'vellum',
    name: '茶染羊皮',
    englishName: 'Aged Vellum',
    isLight: true,
    swatchPrimary: '#D8C9B0',
    swatchAccent: '#5E1A20',
    bgTop: '#DFD2BC',
    bgMid: '#D4C3A8',
    bgBottom: '#C7B496',
    vignetteEdge: 'rgba(116, 90, 58, 0.34)',
    ink: '#211613',
    subInk: '#4B352D',
    muted: '#6E5549',
    accent: '#611920',
    accentSoft: 'rgba(97, 25, 32, 0.08)',
    border: 'rgba(97, 25, 32, 0.48)',
    borderFine: 'rgba(112, 84, 52, 0.36)',
    cardBg: 'rgba(244, 236, 221, 0.42)',
    sealBg: '#5D181E',
    sealInk: '#EFE4D0',
    stampColor: '#6E1B22',
    notchBg: '#AE9B7E',
    filmRail: '#231915',
    sprocket: '#D9C9B0',
    glow: 'rgba(255, 248, 234, 0.42)',
    curtainDark: '#59171D',
    curtainMid: '#78282E',
    useDuskSky: false,
  },
];

// Pure editorial, calligraphic, and engraved serif stacks (ZERO Heiti!)
const F_ENGRAVED = '"Cinzel", "Cormorant Garamond", "Baskerville", "Georgia", serif';
const F_EDITORIAL = '"Cormorant Garamond", "Songti SC", "STSong", "Noto Serif SC", "SimSun", serif';
const F_SONGTI = '"Songti SC", "STSong", "Noto Serif SC", "FangSong", "SimSun", serif';
const F_KAITI = '"Kaiti SC", "STKaiti", "BiauKai", "KaiTi", "Songti SC", serif';

let cachedDarkGrain: HTMLCanvasElement | null = null;
let cachedVellumTexture: HTMLCanvasElement | null = null;

function getDarkVelvetGrain(): HTMLCanvasElement {
  if (cachedDarkGrain) return cachedDarkGrain;
  const c = document.createElement('canvas');
  c.width = 180;
  c.height = 180;
  const g = c.getContext('2d');
  if (g) {
    const imgData = g.createImageData(180, 180);
    let seed = 481516234;
    for (let i = 0; i < imgData.data.length; i += 4) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const v = (seed >>> 24) & 0xff;
      imgData.data[i] = v;
      imgData.data[i + 1] = Math.max(0, v - 6);
      imgData.data[i + 2] = Math.max(0, v - 12);
      imgData.data[i + 3] = 15;
    }
    g.putImageData(imgData, 0, 0);
  }
  cachedDarkGrain = c;
  return c;
}

/** Rich procedural tea-stained cotton rag vellum texture with fibers & speckles */
function getAgedVellumTexture(): HTMLCanvasElement {
  if (cachedVellumTexture) return cachedVellumTexture;
  const c = document.createElement('canvas');
  c.width = 240;
  c.height = 240;
  const g = c.getContext('2d');
  if (g) {
    const imgData = g.createImageData(240, 240);
    let seed = 73918245;
    for (let i = 0; i < imgData.data.length; i += 4) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const v = (seed >>> 24) & 0xff;
      imgData.data[i] = 135 + (v % 48);
      imgData.data[i + 1] = 108 + (v % 40);
      imgData.data[i + 2] = 74 + (v % 34);
      imgData.data[i + 3] = 24;
    }
    g.putImageData(imgData, 0, 0);

    // Delicate organic cotton rag fibers & foxing flecks
    for (let i = 0; i < 65; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const x = (seed >>> 16) % 240;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const y = (seed >>> 16) % 240;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const ang = ((seed >>> 16) % 360) * (Math.PI / 180);
      const len = 5 + ((seed >>> 8) % 14);
      g.strokeStyle =
        i % 3 === 0 ? 'rgba(92, 66, 38, 0.14)' : 'rgba(255, 249, 236, 0.22)';
      g.lineWidth = 0.7;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      g.stroke();
    }
    // Subtle aged foxing dots
    for (let i = 0; i < 22; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const x = (seed >>> 16) % 240;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const y = (seed >>> 16) % 240;
      g.fillStyle = 'rgba(116, 82, 48, 0.14)';
      g.beginPath();
      g.arc(x, y, 0.8 + (i % 2) * 0.7, 0, Math.PI * 2);
      g.fill();
    }
  }
  cachedVellumTexture = c;
  return c;
}

function drawTintedSprite(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  color: string,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  alpha = 1,
) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const off = document.createElement('canvas');
  off.width = Math.max(1, Math.round(dw));
  off.height = Math.max(1, Math.round(dh));
  const octx = off.getContext('2d');
  if (!octx) return;
  octx.drawImage(img, 0, 0, off.width, off.height);
  octx.globalCompositeOperation = 'source-in';
  octx.fillStyle = color;
  octx.fillRect(0, 0, off.width, off.height);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(off, dx, dy, dw, dh);
  ctx.restore();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const tokens = text.trim().match(/\n|[ \t]+|[A-Za-z0-9À-ÿœŒ’'-]+|[^\s]/gu) ?? [];
  const leadingForbidden = new Set([
    '、', '，', '。', '；', '：', '！', '？', '”', '》', ',', '.', ';', '!', '?',
  ]);
  const lines: string[] = [];
  let current = '';

  for (const tok of tokens) {
    if (tok === '\n') {
      lines.push(current.trimEnd());
      current = '';
      if (lines.length >= maxLines) break;
      continue;
    }
    if (/^[ \t]+$/.test(tok)) {
      if (current.length > 0) current += ' ';
      continue;
    }
    const candidate = current + tok;
    if (ctx.measureText(candidate).width > maxWidth && current.trim().length > 0) {
      if (leadingForbidden.has(tok)) {
        lines.push((current.trimEnd() + tok).trimEnd());
        current = '';
      } else {
        lines.push(current.trimEnd());
        current = tok;
      }
      if (lines.length >= maxLines) break;
    } else {
      current = candidate;
    }
  }
  if (current.trim() && lines.length < maxLines) {
    lines.push(current.trimEnd());
  }
  return lines;
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  color: string,
) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawOrnamentalRule(
  ctx: CanvasRenderingContext2D,
  x1: number,
  x2: number,
  y: number,
  color: string,
  starColor: string,
) {
  const mid = (x1 + x2) / 2;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(mid - 18, y);
  ctx.moveTo(mid + 18, y);
  ctx.lineTo(x2, y);
  ctx.stroke();
  drawFourPointStar(ctx, mid, y, 6.5, 2, starColor);
  ctx.fillStyle = starColor;
  ctx.beginPath();
  ctx.arc(mid - 13, y, 1.6, 0, Math.PI * 2);
  ctx.arc(mid + 13, y, 1.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/* =========================================================================
   11 BESPOKE COPPERPLATE-ENGRAVED MUSICAL MOTIFS (100% palette-harmonized!)
   ========================================================================= */
function drawMusicalMotif(
  ctx: CanvasRenderingContext2D,
  productionId: string,
  cx: number,
  cy: number,
  radius: number,
  strokeColor: string,
  alpha = 0.85,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = strokeColor;
  ctx.fillStyle = strokeColor;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const r = radius;

  // Delicate outer botanical/engraving halo
  ctx.lineWidth = 1;
  ctx.save();
  ctx.globalAlpha = alpha * 0.35;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.98, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([2.5, 5]);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.lineWidth = 1.6;

  switch (productionId) {
    case 'sound-of-music': {
      // Engraved Alpine Edelweiss (8 slender pointed petals + golden center cluster)
      for (let i = 0; i < 8; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 4);
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.16);
        ctx.quadraticCurveTo(r * 0.16, -r * 0.45, 0, -r * 0.78);
        ctx.quadraticCurveTo(-r * 0.16, -r * 0.45, 0, -r * 0.16);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.22);
        ctx.lineTo(0, -r * 0.62);
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.15, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * r * 0.08, Math.sin(a) * r * 0.08, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'stepmothers-tea-party': {
      // Baroque Gothic Crown + Ornate Teacup Filigree
      ctx.beginPath();
      ctx.moveTo(-r * 0.56, r * 0.16);
      ctx.lineTo(-r * 0.64, -r * 0.3);
      ctx.lineTo(-r * 0.28, -r * 0.02);
      ctx.lineTo(0, -r * 0.56);
      ctx.lineTo(r * 0.28, -r * 0.02);
      ctx.lineTo(r * 0.64, -r * 0.3);
      ctx.lineTo(r * 0.56, r * 0.16);
      ctx.closePath();
      ctx.stroke();
      // Crown jewels & base band
      ctx.beginPath();
      ctx.moveTo(-r * 0.56, r * 0.28);
      ctx.lineTo(r * 0.56, r * 0.28);
      ctx.stroke();
      [
        [0, -r * 0.62],
        [-r * 0.64, -r * 0.36],
        [r * 0.64, -r * 0.36],
      ].forEach(([px, py]) => drawFourPointStar(ctx, px, py, 5, 1.8, strokeColor));
      // Mirror/teacup curve below
      ctx.beginPath();
      ctx.arc(0, r * 0.32, r * 0.36, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      break;
    }

    case 'tangled': {
      // Floating Sky Lantern with Radiant Sun Crest
      ctx.beginPath();
      ctx.moveTo(-r * 0.32, -r * 0.54);
      ctx.quadraticCurveTo(-r * 0.44, 0, -r * 0.24, r * 0.52);
      ctx.lineTo(r * 0.24, r * 0.52);
      ctx.quadraticCurveTo(r * 0.44, 0, r * 0.32, -r * 0.54);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.54, r * 0.32, r * 0.09, 0, 0, Math.PI * 2);
      ctx.stroke();
      // Radiant Corona Sun inside lantern
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.12, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r * 0.17, Math.sin(a) * r * 0.17);
        ctx.lineTo(Math.cos(a) * r * 0.29, Math.sin(a) * r * 0.29);
        ctx.stroke();
      }
      drawFourPointStar(ctx, -r * 0.58, -r * 0.24, 5, 1.6, strokeColor);
      drawFourPointStar(ctx, r * 0.56, r * 0.22, 4.5, 1.5, strokeColor);
      break;
    }

    case 'rouge-et-noir': {
      // Gothic Bell-Clock Dial ("DingDong") + Crossed Rapier & Heart
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.64, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        const inner = i % 3 === 0 ? r * 0.5 : r * 0.56;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
        ctx.lineTo(Math.cos(a) * r * 0.64, Math.sin(a) * r * 0.64);
        ctx.stroke();
      }
      // Clock hands pointing to passion's hour
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r * 0.42);
      ctx.moveTo(0, 0);
      ctx.lineTo(r * 0.3, r * 0.18);
      ctx.stroke();
      // Delicate heart emblem at top crown
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.64);
      ctx.bezierCurveTo(-r * 0.16, -r * 0.84, -r * 0.26, -r * 0.62, 0, -r * 0.48);
      ctx.bezierCurveTo(r * 0.26, -r * 0.62, r * 0.16, -r * 0.84, 0, -r * 0.64);
      ctx.stroke();
      break;
    }

    case 'mozart-opera-rock': {
      // Crescent Moon ("Dors mon ange") + Baroque Feather Quill + Musical Note
      ctx.beginPath();
      ctx.arc(-r * 0.08, 0, r * 0.56, 0.32 * Math.PI, 1.68 * Math.PI);
      ctx.arc(r * 0.14, 0, r * 0.44, 1.58 * Math.PI, 0.42 * Math.PI, true);
      ctx.closePath();
      ctx.stroke();
      // Sweeping feather quill diagonal
      ctx.beginPath();
      ctx.moveTo(-r * 0.46, r * 0.56);
      ctx.quadraticCurveTo(r * 0.08, 0, r * 0.58, -r * 0.54);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(r * 0.58, -r * 0.54);
      ctx.quadraticCurveTo(r * 0.48, -r * 0.12, r * 0.04, r * 0.18);
      ctx.quadraticCurveTo(r * 0.12, -r * 0.26, r * 0.58, -r * 0.54);
      ctx.stroke();
      drawFourPointStar(ctx, r * 0.26, r * 0.36, 5.5, 1.8, strokeColor);
      break;
    }

    case 'man-of-la-mancha': {
      // Iconic La Mancha Windmill Sails + Knight's Tilted Lance
      // Tower silhouette
      ctx.beginPath();
      ctx.moveTo(-r * 0.22, r * 0.66);
      ctx.lineTo(-r * 0.14, -r * 0.1);
      ctx.quadraticCurveTo(0, -r * 0.26, r * 0.14, -r * 0.1);
      ctx.lineTo(r * 0.22, r * 0.66);
      ctx.closePath();
      ctx.stroke();
      // 4 lattice windmill blades
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.translate(0, -r * 0.12);
        ctx.rotate((i * Math.PI) / 2 + Math.PI / 4);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r * 0.68);
        ctx.strokeRect(0, -r * 0.64, r * 0.15, r * 0.46);
        for (let k = 1; k <= 3; k++) {
          const ly = -r * 0.18 - k * r * 0.115;
          ctx.beginPath();
          ctx.moveTo(0, ly);
          ctx.lineTo(r * 0.15, ly);
          ctx.stroke();
        }
        ctx.restore();
      }
      break;
    }

    case 'waiting-on-a-wish': {
      // Wishing Star Constellation over Stone Well Arch
      ctx.beginPath();
      ctx.arc(0, r * 0.12, r * 0.52, Math.PI, 0);
      ctx.moveTo(-r * 0.58, r * 0.12);
      ctx.lineTo(r * 0.58, r * 0.12);
      ctx.moveTo(-r * 0.44, r * 0.12);
      ctx.lineTo(-r * 0.44, r * 0.58);
      ctx.lineTo(r * 0.44, r * 0.58);
      ctx.lineTo(r * 0.44, r * 0.12);
      ctx.stroke();
      drawFourPointStar(ctx, 0, -r * 0.34, r * 0.24, r * 0.06, strokeColor);
      drawFourPointStar(ctx, -r * 0.36, -r * 0.48, 5, 1.6, strokeColor);
      drawFourPointStar(ctx, r * 0.4, -r * 0.44, 4.5, 1.5, strokeColor);
      break;
    }

    case 'fengsheng': {
      // Geometric Origami Peace Dove + Telegraph Signal Arcs
      ctx.beginPath();
      ctx.moveTo(-r * 0.64, -r * 0.16);
      ctx.lineTo(r * 0.04, -r * 0.56);
      ctx.lineTo(r * 0.24, -r * 0.04);
      ctx.lineTo(r * 0.68, -r * 0.24);
      ctx.lineTo(r * 0.34, r * 0.26);
      ctx.lineTo(-r * 0.16, r * 0.44);
      ctx.closePath();
      ctx.stroke();
      // Origami crease lines
      ctx.beginPath();
      ctx.moveTo(-r * 0.64, -r * 0.16);
      ctx.lineTo(r * 0.24, -r * 0.04);
      ctx.lineTo(-r * 0.16, r * 0.44);
      ctx.moveTo(r * 0.04, -r * 0.56);
      ctx.lineTo(-r * 0.16, r * 0.44);
      ctx.stroke();
      // Subtle Morse code dots & dashes below
      ctx.beginPath();
      ctx.moveTo(-r * 0.46, r * 0.64);
      ctx.lineTo(-r * 0.26, r * 0.64);
      ctx.moveTo(-r * 0.12, r * 0.64);
      ctx.lineTo(-r * 0.08, r * 0.64);
      ctx.moveTo(r * 0.06, r * 0.64);
      ctx.lineTo(r * 0.34, r * 0.64);
      ctx.stroke();
      break;
    }

    case 'die': {
      // Ornate Symmetrical Swallowtail Butterfly Wings in Copperplate Linework
      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.scale(dir, 1);
        // Upper wing
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.1);
        ctx.bezierCurveTo(r * 0.24, -r * 0.68, r * 0.84, -r * 0.54, r * 0.66, -r * 0.04);
        ctx.bezierCurveTo(r * 0.56, r * 0.14, r * 0.22, r * 0.12, 0, r * 0.06);
        ctx.stroke();
        // Lower swallowtail wing
        ctx.beginPath();
        ctx.moveTo(0, r * 0.06);
        ctx.bezierCurveTo(r * 0.46, r * 0.12, r * 0.6, r * 0.54, r * 0.26, r * 0.66);
        ctx.bezierCurveTo(r * 0.12, r * 0.52, r * 0.06, r * 0.32, 0, r * 0.22);
        ctx.stroke();
        // Wing filigree vein
        ctx.beginPath();
        ctx.ellipse(r * 0.36, -r * 0.18, r * 0.14, r * 0.07, -0.35, 0, Math.PI * 2);
        ctx.stroke();
        // Antenna
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.24);
        ctx.quadraticCurveTo(r * 0.12, -r * 0.54, r * 0.24, -r * 0.58);
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.28);
      ctx.lineTo(0, r * 0.34);
      ctx.stroke();
      break;
    }

    case 'xianyiren': {
      // Interlocking Geometric X & Mathematical Compass / Hourglass
      ctx.beginPath();
      ctx.moveTo(-r * 0.46, -r * 0.56);
      ctx.lineTo(r * 0.46, -r * 0.56);
      ctx.lineTo(-r * 0.46, r * 0.56);
      ctx.lineTo(r * 0.46, r * 0.56);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2);
      ctx.stroke();
      drawFourPointStar(ctx, 0, 0, r * 0.14, r * 0.04, strokeColor);
      break;
    }

    default: {
      // 《她对此感到厌烦》: Broken Gilded Cage Arch + Soaring Awakening Wings
      // Open broken arch
      ctx.beginPath();
      ctx.arc(0, r * 0.06, r * 0.56, 0.8 * Math.PI, 1.42 * Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, r * 0.06, r * 0.56, 1.58 * Math.PI, 2.2 * Math.PI);
      ctx.stroke();
      // Rising twin wings bursting upward
      for (const dir of [-1, 1]) {
        ctx.save();
        ctx.scale(dir, 1);
        ctx.beginPath();
        ctx.moveTo(r * 0.04, r * 0.22);
        ctx.quadraticCurveTo(r * 0.48, -r * 0.04, r * 0.68, -r * 0.46);
        ctx.quadraticCurveTo(r * 0.32, -r * 0.36, r * 0.06, -r * 0.04);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(r * 0.14, r * 0.32);
        ctx.quadraticCurveTo(r * 0.44, r * 0.2, r * 0.54, -r * 0.12);
        ctx.stroke();
        ctx.restore();
      }
      drawFourPointStar(ctx, 0, -r * 0.54, r * 0.16, r * 0.05, strokeColor);
      break;
    }
  }

  ctx.restore();
}

/** Embossed circular troupe wax/foil seal */
function drawTroupeSeal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  palette: TicketPalette,
  angle = -0.12,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  ctx.fillStyle = palette.sealBg;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = palette.sealInk;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, radius - 5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 0.9;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.arc(0, 0, radius - 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = palette.sealInk;
  ctx.textAlign = 'center';
  ctx.font = `600 ${Math.round(radius * 0.16)}px ${F_ENGRAVED}`;
  ctx.fillText('FOUR SEASONS', 0, -radius * 0.28);

  ctx.font = `700 ${Math.round(radius * 0.25)}px ${F_SONGTI}`;
  ctx.fillText('四季剧团', 0, radius * 0.09);

  ctx.font = `600 ${Math.round(radius * 0.175)}px ${F_ENGRAVED}`;
  ctx.fillText('2026 · 12.24', 0, radius * 0.42);

  drawFourPointStar(ctx, -radius * 0.62, 0, 3.6, 1.2, palette.sealInk);
  drawFourPointStar(ctx, radius * 0.62, 0, 3.6, 1.2, palette.sealInk);
  ctx.restore();
}

/** Optional vintage box-office rubber/foil stamp — drawn ONLY when audience fills seatInput! */
function drawOptionalSeatStamp(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  seatText: string,
  palette: TicketPalette,
  angle = -0.11,
) {
  const cleaned = seatText.trim();
  if (!cleaned) return;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  const headerLabel = 'RESERVED SEAT · 专属席位';
  ctx.font = `600 11.5px ${F_ENGRAVED}`;
  const headerW = ctx.measureText(headerLabel).width;
  ctx.font = `700 22px ${F_SONGTI}`;
  const seatW = ctx.measureText(cleaned).width;
  const w = Math.min(228, Math.max(186, Math.max(headerW, seatW) + 36));
  const h = 76;

  // Subtle translucent ink stamp wash
  ctx.fillStyle = palette.isLight
    ? 'rgba(110, 27, 34, 0.07)'
    : 'rgba(214, 168, 124, 0.08)';
  ctx.fillRect(-w / 2, -h / 2, w, h);

  ctx.strokeStyle = palette.stampColor;
  ctx.lineWidth = 2.4;
  ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.lineWidth = 0.9;
  ctx.strokeRect(-w / 2 + 5, -h / 2 + 5, w - 10, h - 10);

  ctx.fillStyle = palette.stampColor;
  ctx.textAlign = 'center';
  ctx.font = `600 11.5px ${F_ENGRAVED}`;
  ctx.fillText(headerLabel, 0, -11);

  ctx.font = `700 22px ${F_SONGTI}`;
  const clipped = wrapText(ctx, cleaned, w - 24, 1)[0] ?? cleaned;
  ctx.fillText(clipped, 0, 20);
  ctx.restore();
}

function drawBarcode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  seedStr: string,
  color: string,
) {
  ctx.save();
  ctx.fillStyle = color;
  let bx = x;
  let seed = 20261224;
  for (let i = 0; i < seedStr.length; i++) {
    seed = ((seed * 33) ^ seedStr.charCodeAt(i)) >>> 0;
  }
  while (bx < x + w - 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const bw = 1.6 + (seed % 4);
    const gap = 2.6 + ((seed >>> 4) % 4);
    ctx.fillRect(bx, y, bw, h);
    bx += bw + gap;
  }
  ctx.restore();
}

function drawBasePaper(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  palette: TicketPalette,
  duskSky: HTMLImageElement | null,
) {
  const grad = ctx.createLinearGradient(0, 0, width * 0.35, height);
  grad.addColorStop(0, palette.bgTop);
  grad.addColorStop(0.5, palette.bgMid);
  grad.addColorStop(1, palette.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  if (palette.useDuskSky && duskSky && duskSky.complete && duskSky.naturalWidth > 0) {
    ctx.save();
    ctx.globalAlpha = 0.28;
    const ir = duskSky.naturalWidth / duskSky.naturalHeight;
    const br = width / height;
    let sx = 0;
    let sy = 0;
    let sw = duskSky.naturalWidth;
    let sh = duskSky.naturalHeight;
    if (ir > br) {
      sw = duskSky.naturalHeight * br;
      sx = (duskSky.naturalWidth - sw) / 2;
    } else {
      sh = duskSky.naturalWidth / br;
      sy = (duskSky.naturalHeight - sh) / 2;
    }
    ctx.drawImage(duskSky, sx, sy, sw, sh, 0, 0, width, height);
    ctx.restore();
  }

  // Soft stage glow in center
  const glow = ctx.createRadialGradient(
    width * 0.5,
    height * 0.3,
    20,
    width * 0.5,
    height * 0.3,
    540,
  );
  glow.addColorStop(0, palette.glow);
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Tactile cotton rag vellum fibers or dark velvet micro-grain
  const tex = palette.isLight ? getAgedVellumTexture() : getDarkVelvetGrain();
  const pattern = ctx.createPattern(tex, 'repeat');
  if (pattern) {
    ctx.save();
    ctx.globalAlpha = palette.isLight ? 0.92 : 0.42;
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  // Subtle aged vignette around outer border for dimensional paper depth
  const vig = ctx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    width * 0.25,
    width * 0.5,
    height * 0.5,
    height * 0.72,
  );
  vig.addColorStop(0, 'transparent');
  vig.addColorStop(1, palette.vignetteEdge);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);
}

function formatQuote(message: string, production: MusicalProduction): string {
  const raw =
    message.trim() ||
    production.tracks[0]?.goldenLine ||
    '在幕布升起的两个小时里，活过另一种滚烫的人生。';
  const hasQuotes = /^[“"「]/.test(raw) && /[”"」]$/.test(raw);
  return hasQuotes ? raw : `“${raw}”`;
}

/* =========================================================================
   LAYOUT 1 · 歌剧大幕 (Proscenium Arch + Engraved Musical Medallion + Optional Seat Stamp)
   ========================================================================= */
function renderProsceniumLayout(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  palette: TicketPalette,
  params: RenderTicketParams,
) {
  const { playbill, production, audienceId, signature, message, seatText, assets } =
    params;

  drawBasePaper(ctx, width, height, palette, assets.duskSky);

  // Subtle draped theatre curtain folds at top corners
  ctx.save();
  ctx.fillStyle = palette.curtainDark;
  ctx.globalAlpha = palette.isLight ? 0.11 : 0.55;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(320, 0);
  ctx.quadraticCurveTo(175, 125, 0, 275);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(width, 0);
  ctx.lineTo(width - 320, 0);
  ctx.quadraticCurveTo(width - 175, 125, width, 275);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  const mx = 42;
  const my = 42;
  const fw = width - mx * 2;
  const fh = height - my * 2;

  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.8;
  ctx.strokeRect(mx, my, fw, fh);

  const inset = 14;
  const ix = mx + inset;
  const iy = my + inset;
  const iw = fw - inset * 2;
  const ih = fh - inset * 2;
  const archR = 128;

  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(ix, iy + ih);
  ctx.lineTo(ix, iy + archR);
  ctx.quadraticCurveTo(ix, iy, ix + archR, iy);
  ctx.lineTo(ix + iw - archR, iy);
  ctx.quadraticCurveTo(ix + iw, iy, ix + iw, iy + archR);
  ctx.lineTo(ix + iw, iy + ih);
  ctx.closePath();
  ctx.stroke();

  drawFourPointStar(ctx, mx + 26, my + 26, 6.5, 2, palette.accent);
  drawFourPointStar(ctx, width - mx - 26, my + 26, 6.5, 2, palette.accent);
  drawFourPointStar(ctx, mx + 26, height - my - 26, 6.5, 2, palette.accent);
  drawFourPointStar(ctx, width - mx - 26, height - my - 26, 6.5, 2, palette.accent);

  if (assets.fourSeasonsH) {
    const fsW = 186;
    const fsH =
      (assets.fourSeasonsH.naturalHeight / assets.fourSeasonsH.naturalWidth) * fsW;
    drawTintedSprite(
      ctx,
      assets.fourSeasonsH,
      palette.accent,
      (width - fsW) / 2,
      78,
      fsW,
      fsH,
      0.9,
    );
  }

  if (assets.troupeCalligraphy) {
    const tW = 410;
    const tH =
      (assets.troupeCalligraphy.naturalHeight / assets.troupeCalligraphy.naturalWidth) *
      tW;
    drawTintedSprite(
      ctx,
      assets.troupeCalligraphy,
      palette.subInk,
      (width - tW) / 2,
      146,
      tW,
      tH,
      0.9,
    );
  }

  drawOrnamentalRule(ctx, 118, width - 118, 210, palette.borderFine, palette.accent);

  ctx.save();
  ctx.textAlign = 'center';
  if (!palette.isLight) {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;
  }
  ctx.fillStyle = palette.ink;
  ctx.font = `400 72px ${F_KAITI}`;
  ctx.fillText(`《${playbill.title}》`, width / 2, 302);
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 17px ${F_ENGRAVED}`;
  ctx.fillText('SECOND LIFE THEATRE  ·  MUSICAL GALA', width / 2, 342);

  // Date band
  const dateY = 424;
  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(100, dateY - 50);
  ctx.lineTo(width - 100, dateY - 50);
  ctx.moveTo(100, dateY + 44);
  ctx.lineTo(width - 100, dateY + 44);
  ctx.stroke();

  ctx.textAlign = 'right';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 16px ${F_ENGRAVED}`;
  ctx.fillText('YEAR 2026 · THU', width / 2 - 124, dateY - 11);
  ctx.fillStyle = palette.subInk;
  ctx.font = `500 19px ${F_SONGTI}`;
  ctx.fillText(playbill.subtitle, width / 2 - 124, dateY + 20);

  ctx.textAlign = 'center';
  ctx.fillStyle = palette.ink;
  ctx.font = `600 74px ${F_EDITORIAL}`;
  ctx.fillText(playbill.dateDay, width / 2, dateY + 20);

  ctx.textAlign = 'left';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 16px ${F_ENGRAVED}`;
  ctx.fillText('EVENING 18:15', width / 2 + 124, dateY - 11);
  ctx.fillStyle = palette.subInk;
  ctx.font = `500 19px ${F_SONGTI}`;
  ctx.fillText('临港校区 · 学术楼117', width / 2 + 124, dateY + 20);

  // Musical Spotlight Card with Subtle Engraved Motif Watermark
  const cardX = 92;
  const cardY = 504;
  const cardW = width - 184;
  const cardH = 432;

  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(cardX, cardY, cardW, cardH);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.1;
  ctx.strokeRect(cardX, cardY, cardW, cardH);

  // Bespoke copperplate-engraved musical motif subtly watermarked on right side of card
  drawMusicalMotif(
    ctx,
    production.id,
    cardX + cardW - 112,
    cardY + 132,
    88,
    palette.accent,
    palette.isLight ? 0.24 : 0.22,
  );

  // Delicate brass corner brackets
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 2.2;
  const bLen = 20;
  [
    [cardX, cardY, 1, 1],
    [cardX + cardW, cardY, -1, 1],
    [cardX, cardY + cardH, 1, -1],
    [cardX + cardW, cardY + cardH, -1, -1],
  ].forEach(([bx, by, sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(bx + sx * bLen, by);
    ctx.lineTo(bx, by);
    ctx.lineTo(bx, by + sy * bLen);
    ctx.stroke();
  });

  ctx.textAlign = 'left';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 15px ${F_ENGRAVED}`;
  ctx.fillText(
    `PROGRAMME MOMENT · NO.${String(production.order).padStart(2, '0')}`,
    cardX + 34,
    cardY + 46,
  );

  ctx.fillStyle = palette.ink;
  ctx.font = `700 40px ${F_SONGTI}`;
  ctx.fillText(`《${production.musicalTitle}》`, cardX + 22, cardY + 102);

  ctx.fillStyle = palette.subInk;
  ctx.font = `italic 500 25px ${F_EDITORIAL}`;
  const trackLines = wrapText(ctx, production.tracksHeadline, cardW - 180, 2);
  trackLines.forEach((line, i) => {
    ctx.fillText(line, cardX + 34, cardY + 144 + i * 33);
  });

  const castY = cardY + 154 + trackLines.length * 33;
  ctx.fillStyle = palette.muted;
  ctx.font = `500 19px ${F_SONGTI}`;
  const castLines = wrapText(
    ctx,
    `参演：${production.performers.join('、')}`,
    cardW - 76,
    2,
  );
  castLines.forEach((line, i) => {
    ctx.fillText(line, cardX + 34, castY + i * 28);
  });

  const qLineY = castY + castLines.length * 28 + 20;
  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cardX + 34, qLineY);
  ctx.lineTo(cardX + cardW - 34, qLineY);
  ctx.stroke();

  ctx.fillStyle = palette.ink;
  ctx.font = `400 25px ${F_KAITI}`;
  const quoteLines = wrapText(ctx, formatQuote(message, production), cardW - 68, 4);
  quoteLines.forEach((line, i) => {
    ctx.fillText(line, cardX + 34, qLineY + 44 + i * 36);
  });

  // Perforated tear-off divider + semicircular notches
  const tearY = 986;
  ctx.save();
  ctx.setLineDash([9, 8]);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(mx + 22, tearY);
  ctx.lineTo(width - mx - 22, tearY);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = palette.notchBg;
  ctx.beginPath();
  ctx.arc(mx, tearY, 22, -Math.PI / 2, Math.PI / 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(width - mx, tearY, 22, Math.PI / 2, (Math.PI * 3) / 2);
  ctx.fill();

  // Lower Stub
  const stubX = 92;
  const stubW = width - 184;
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 14px ${F_ENGRAVED}`;
  ctx.fillText('ADMIT ONE  ·  AUDIENCE KEEPSAKE STUB', stubX, tearY + 50);

  ctx.fillStyle = palette.ink;
  ctx.font = `400 38px ${F_KAITI}`;
  ctx.fillText(audienceId.trim() || '特邀观演人', stubX, tearY + 104);

  ctx.fillStyle = palette.subInk;
  ctx.font = signature.trim()
    ? `500 20px ${F_SONGTI}`
    : `italic 500 22px ${F_EDITORIAL}`;
  const sigText =
    signature.trim() || 'Live Another Life Tonight · 校四季音乐剧团';
  const sigMaxW = seatText.trim() ? stubW - 230 : stubW - 140;
  ctx.fillText(wrapText(ctx, sigText, sigMaxW, 1)[0] ?? '', stubX, tearY + 144);

  // If user filled seat, stamp an authentic vintage Seat Stamp; otherwise display troupe wax seal cleanly!
  if (seatText.trim()) {
    drawOptionalSeatStamp(
      ctx,
      stubX + stubW - 108,
      tearY + 104,
      seatText,
      palette,
      -0.09,
    );
  } else {
    drawTroupeSeal(ctx, stubX + stubW - 60, tearY + 102, 50, palette, 0.12);
  }

  const metaY = tearY + 206;
  ctx.strokeStyle = palette.borderFine;
  ctx.beginPath();
  ctx.moveTo(stubX, metaY - 26);
  ctx.lineTo(stubX + stubW, metaY - 26);
  ctx.stroke();

  const cols = [
    { label: 'VENUE / 演出地点', value: '学术楼 117' },
    { label: 'DATE / 演出场次', value: '2026.12.24 · 18:15' },
    { label: 'EDITION / 典藏版', value: `NO.${String(production.order).padStart(2, '0')} / XI` },
  ];
  cols.forEach((col, i) => {
    const cx = stubX + i * (stubW / 3);
    ctx.fillStyle = palette.muted;
    ctx.font = `600 12.5px ${F_ENGRAVED}`;
    ctx.fillText(col.label, cx, metaY);
    ctx.fillStyle = palette.ink;
    ctx.font = `600 22px ${F_EDITORIAL}`;
    ctx.fillText(col.value, cx, metaY + 33);
  });

  drawBarcode(
    ctx,
    stubX,
    height - 116,
    stubW,
    28,
    `${production.id}-${audienceId}-${seatText}`,
    palette.border,
  );
}

/* =========================================================================
   LAYOUT 2 · 35mm 胶片放映 (Copperplate Engraved Film Frame + Vertical PSD Calligraphy)
   ========================================================================= */
function renderCinemaLayout(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  palette: TicketPalette,
  params: RenderTicketParams,
) {
  const { playbill, production, audienceId, signature, message, seatText, assets } =
    params;

  drawBasePaper(ctx, width, height, palette, assets.duskSky);

  // Dual 35mm cinema film rails
  const railW = 62;
  ctx.fillStyle = palette.filmRail;
  ctx.fillRect(0, 0, railW, height);
  ctx.fillRect(width - railW, 0, railW, height);

  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(railW, 0);
  ctx.lineTo(railW, height);
  ctx.moveTo(width - railW, 0);
  ctx.lineTo(width - railW, height);
  ctx.stroke();

  ctx.fillStyle = palette.sprocket;
  for (let y = 24; y < height - 24; y += 54) {
    ctx.beginPath();
    ctx.roundRect(18, y, 26, 30, 5);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(width - railW + 18, y, 26, 30, 5);
    ctx.fill();
  }

  // Vertical 35mm edge codes
  ctx.save();
  ctx.fillStyle = palette.accent;
  ctx.globalAlpha = 0.6;
  ctx.font = `600 12px ${F_ENGRAVED}`;
  ctx.textAlign = 'center';
  const marks = [
    'FS-26 · 35MM',
    '12.24 · 18:15',
    `SCENE ${String(production.order).padStart(2, '0')}A`,
    'SECOND LIFE',
  ];
  marks.forEach((txt, idx) => {
    ctx.save();
    ctx.translate(railW + 16, 200 + idx * 310);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(txt, 0, 0);
    ctx.restore();
  });
  ctx.restore();

  const innerX = railW + 38;
  const innerW = width - (railW + 38) * 2;

  ctx.textAlign = 'left';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 15px ${F_ENGRAVED}`;
  ctx.fillText('35MM CINEMA PLAYBILL · FOUR SEASONS', innerX, 66);

  ctx.textAlign = 'right';
  ctx.fillStyle = palette.muted;
  ctx.font = `600 15px ${F_ENGRAVED}`;
  ctx.fillText(`REEL ${String(production.order).padStart(2, '0')} / 11`, innerX + innerW, 66);

  // Top Widescreen Engraved Motif Film Frame (replaces clashing cover photo!)
  const frameX = innerX;
  const frameY = 86;
  const frameW = innerW;
  const frameH = 336;

  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(frameX, frameY, frameW, frameH);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(frameX, frameY, frameW, frameH);
  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 0.9;
  ctx.strokeRect(frameX + 10, frameY + 10, frameW - 20, frameH - 20);

  // Subtle architectural viewfinder crosshairs inside film frame
  const fcx = frameX + frameW / 2;
  const fcy = frameY + frameH / 2 - 12;
  ctx.save();
  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(frameX + 26, fcy);
  ctx.lineTo(fcx - 120, fcy);
  ctx.moveTo(fcx + 120, fcy);
  ctx.lineTo(frameX + frameW - 26, fcy);
  ctx.stroke();
  ctx.restore();

  // Centered bespoke copperplate engraving for this specific musical!
  drawMusicalMotif(ctx, production.id, fcx, fcy, 108, palette.accent, 0.92);

  // Bottom cinema frame caption inside engraved plate
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.ink;
  ctx.font = `600 23px ${F_SONGTI}`;
  ctx.fillText(`《${production.musicalTitle}》`, frameX + 22, frameY + frameH - 24);

  ctx.textAlign = 'right';
  ctx.fillStyle = palette.accent;
  ctx.font = `italic 500 20px ${F_EDITORIAL}`;
  ctx.fillText(
    `${playbill.dateYear}.${playbill.dateDay} · ${playbill.timeText}`,
    frameX + frameW - 26,
    frameY + frameH - 26,
  );

  // Middle Asymmetric Stage: Left = Genuine PSD Vertical Calligraphy + Right = Editorial Copy
  const midY = frameY + frameH + 34;
  const midH = 524;
  const calligColW = 192;

  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(innerX, midY, calligColW, midH);
  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 1;
  ctx.strokeRect(innerX, midY, calligColW, midH);

  if (assets.titleV) {
    const padV = 18;
    const scale = Math.min(
      (calligColW - 16) / assets.titleV.naturalWidth,
      (midH - padV * 2) / assets.titleV.naturalHeight,
    );
    const dw = assets.titleV.naturalWidth * scale;
    const dh = assets.titleV.naturalHeight * scale;
    drawTintedSprite(
      ctx,
      assets.titleV,
      palette.ink,
      innerX + (calligColW - dw) / 2,
      midY + (midH - dh) / 2,
      dw,
      dh,
      0.95,
    );
  }

  const rightX = innerX + calligColW + 26;
  const rightW = innerW - calligColW - 26;

  ctx.textAlign = 'left';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 15px ${F_ENGRAVED}`;
  ctx.fillText('SECOND LIFE THEATRE', rightX, midY + 22);

  ctx.fillStyle = palette.ink;
  ctx.font = `600 58px ${F_EDITORIAL}`;
  ctx.fillText(playbill.dateDay, rightX, midY + 86);

  ctx.fillStyle = palette.subInk;
  ctx.font = `600 18px ${F_SONGTI}`;
  ctx.fillText(
    `${playbill.dateYear} · ${playbill.weekday} 晚 ${playbill.timeText}`,
    rightX + 148,
    midY + 62,
  );
  ctx.fillStyle = palette.muted;
  ctx.font = `500 17px ${F_SONGTI}`;
  ctx.fillText('上海电力大学临港校区 学术楼117', rightX, midY + 120);

  drawOrnamentalRule(
    ctx,
    rightX,
    rightX + rightW,
    midY + 146,
    palette.borderFine,
    palette.accent,
  );

  ctx.fillStyle = palette.accent;
  ctx.font = `600 14px ${F_ENGRAVED}`;
  ctx.fillText('SELECTED NUMBER', rightX, midY + 182);

  ctx.fillStyle = palette.ink;
  ctx.font = `italic 500 28px ${F_EDITORIAL}`;
  const tLines = wrapText(ctx, production.tracksHeadline, rightW, 2);
  tLines.forEach((line, i) => {
    ctx.fillText(line, rightX, midY + 220 + i * 35);
  });

  const castTop = midY + 232 + tLines.length * 35;
  ctx.fillStyle = palette.subInk;
  ctx.font = `500 18px ${F_SONGTI}`;
  const cLines = wrapText(
    ctx,
    `参演：${production.performers.join('、')}`,
    rightW,
    2,
  );
  cLines.forEach((line, i) => {
    ctx.fillText(line, rightX, castTop + i * 28);
  });

  const qBoxY = castTop + cLines.length * 28 + 20;
  const qBoxH = midY + midH - qBoxY;
  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(rightX, qBoxY, rightW, qBoxH);
  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 1;
  ctx.strokeRect(rightX, qBoxY, rightW, qBoxH);
  ctx.fillStyle = palette.accent;
  ctx.fillRect(rightX, qBoxY, 4, qBoxH);

  ctx.fillStyle = palette.ink;
  ctx.font = `400 23px ${F_KAITI}`;
  const qLines = wrapText(ctx, formatQuote(message, production), rightW - 34, 4);
  qLines.forEach((line, i) => {
    ctx.fillText(line, rightX + 18, qBoxY + 40 + i * 33);
  });

  // Perforated Cinema Tear Line
  const tearY = 1018;
  ctx.save();
  ctx.setLineDash([8, 7]);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(railW + 10, tearY);
  ctx.lineTo(width - railW - 10, tearY);
  ctx.stroke();
  ctx.restore();

  // Lower Cinema Stub
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 14px ${F_ENGRAVED}`;
  ctx.fillText('AUDIENCE PASS · 校四季音乐剧团', innerX, tearY + 46);

  ctx.fillStyle = palette.ink;
  ctx.font = `400 36px ${F_KAITI}`;
  ctx.fillText(audienceId.trim() || '特邀观演人', innerX, tearY + 98);

  ctx.fillStyle = palette.subInk;
  ctx.font = signature.trim()
    ? `500 20px ${F_SONGTI}`
    : `italic 500 21px ${F_EDITORIAL}`;
  const sigMaxW = seatText.trim() ? innerW - 224 : innerW - 130;
  ctx.fillText(
    wrapText(
      ctx,
      signature.trim() || 'Cinema & Stage Memories · 2026',
      sigMaxW,
      1,
    )[0] ?? '',
    innerX,
    tearY + 136,
  );

  // Stamp ONLY if user entered seat; otherwise subtle troupe seal
  if (seatText.trim()) {
    drawOptionalSeatStamp(
      ctx,
      innerX + innerW - 106,
      tearY + 98,
      seatText,
      palette,
      -0.11,
    );
  } else {
    drawTroupeSeal(ctx, innerX + innerW - 56, tearY + 96, 46, palette, 0.1);
  }

  ctx.textAlign = 'left';
  ctx.fillStyle = palette.muted;
  ctx.font = `600 15px ${F_ENGRAVED}`;
  ctx.fillText(
    `EDITION NO.${String(production.order).padStart(2, '0')}   ·   学术楼 117   ·   2026.12.24`,
    innerX,
    tearY + 196,
  );

  drawBarcode(
    ctx,
    innerX,
    tearY + 216,
    innerW,
    30,
    `${production.id}-${audienceId}-${seatText}`,
    palette.border,
  );
}

/* =========================================================================
   LAYOUT 3 · 活版藏书票 (Art Deco Notched Corners + Engraved Musical Emblem + Optional Seat Stamp)
   ========================================================================= */
function renderBookplateLayout(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  palette: TicketPalette,
  params: RenderTicketParams,
) {
  const { playbill, production, audienceId, signature, message, seatText, assets } =
    params;

  drawBasePaper(ctx, width, height, palette, assets.duskSky);

  const m = 40;
  const r = 34;

  const traceNotchedRect = (x: number, y: number, w: number, h: number, cr: number) => {
    ctx.beginPath();
    ctx.moveTo(x + cr, y);
    ctx.lineTo(x + w - cr, y);
    ctx.arc(x + w, y, cr, Math.PI, Math.PI / 2, true);
    ctx.lineTo(x + w, y + h - cr);
    ctx.arc(x + w, y + h, cr, -Math.PI / 2, Math.PI, true);
    ctx.lineTo(x + cr, y + h);
    ctx.arc(x, y + h, cr, 0, -Math.PI / 2, true);
    ctx.lineTo(x, y + cr);
    ctx.arc(x, y, cr, Math.PI / 2, 0, true);
    ctx.closePath();
  };

  ctx.save();
  ctx.fillStyle = palette.notchBg;
  ctx.beginPath();
  ctx.rect(0, 0, width, height);
  traceNotchedRect(
    m - 12,
    m - 12,
    width - (m - 12) * 2,
    height - (m - 12) * 2,
    r + 6,
  );
  ctx.fill('evenodd');
  ctx.restore();

  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 2;
  traceNotchedRect(m, m, width - m * 2, height - m * 2, r);
  ctx.stroke();

  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 1;
  traceNotchedRect(m + 12, m + 12, width - (m + 12) * 2, height - (m + 12) * 2, r - 6);
  ctx.stroke();

  const innerX = 86;
  const innerW = width - 172;

  ctx.textAlign = 'center';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 16px ${F_ENGRAVED}`;
  ctx.fillText('EX LIBRIS  ·  SECOND LIFE THEATRE  ·  2026', width / 2, 102);

  if (assets.troupeCalligraphy) {
    const tW = 400;
    const tH =
      (assets.troupeCalligraphy.naturalHeight / assets.troupeCalligraphy.naturalWidth) *
      tW;
    drawTintedSprite(
      ctx,
      assets.troupeCalligraphy,
      palette.ink,
      (width - tW) / 2,
      122,
      tW,
      tH,
      0.88,
    );
  }

  drawOrnamentalRule(
    ctx,
    innerX,
    innerX + innerW,
    190,
    palette.borderFine,
    palette.accent,
  );

  // Split Architectural Header: Left Seal Cartouche + Right Date Masthead
  const splitY = 218;
  const splitH = 306;
  const cartoucheW = 112;

  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(innerX, splitY, cartoucheW, splitH);
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(innerX, splitY, cartoucheW, splitH);
  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 0.9;
  ctx.strokeRect(innerX + 6, splitY + 6, cartoucheW - 12, splitH - 12);

  if (assets.titleChars) {
    const pad = 16;
    const scale = Math.min(
      (cartoucheW - pad * 2) / assets.titleChars.naturalWidth,
      (splitH - pad * 2) / assets.titleChars.naturalHeight,
    );
    const dw = assets.titleChars.naturalWidth * scale;
    const dh = assets.titleChars.naturalHeight * scale;
    drawTintedSprite(
      ctx,
      assets.titleChars,
      palette.accent,
      innerX + (cartoucheW - dw) / 2,
      splitY + (splitH - dh) / 2,
      dw,
      dh,
      0.95,
    );
  }

  const mastX = innerX + cartoucheW + 34;
  const mastW = innerW - cartoucheW - 34;

  ctx.textAlign = 'left';
  ctx.fillStyle = palette.ink;
  ctx.font = `400 56px ${F_KAITI}`;
  ctx.fillText('第二人生剧场', mastX, splitY + 64);

  ctx.fillStyle = palette.accent;
  ctx.font = `italic 500 24px ${F_EDITORIAL}`;
  ctx.fillText('Four Seasons Musical Showcase', mastX, splitY + 104);

  ctx.strokeStyle = palette.borderFine;
  ctx.beginPath();
  ctx.moveTo(mastX, splitY + 128);
  ctx.lineTo(mastX + mastW, splitY + 128);
  ctx.stroke();

  ctx.fillStyle = palette.ink;
  ctx.font = `600 84px ${F_EDITORIAL}`;
  ctx.fillText(playbill.dateDay, mastX, splitY + 216);

  ctx.fillStyle = palette.accent;
  ctx.font = `600 18px ${F_ENGRAVED}`;
  ctx.fillText('DEC · 2026 · THU', mastX + 224, splitY + 178);
  ctx.fillStyle = palette.subInk;
  ctx.font = `600 23px ${F_SONGTI}`;
  ctx.fillText(`晚 ${playbill.timeText} 开演`, mastX + 224, splitY + 212);

  ctx.fillStyle = palette.muted;
  ctx.font = `500 20px ${F_SONGTI}`;
  ctx.fillText('上海电力大学临港校区 · 学术楼 117', mastX, splitY + 274);

  // Center Collector Spotlight with Bespoke Musical Copperplate Engraving
  const spotY = splitY + splitH + 28;
  const spotH = 386;

  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(innerX, spotY, innerW, spotH);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(innerX, spotY, innerW, spotH);

  // Engraved musical motif cleanly nestled on right side of bookplate panel
  drawMusicalMotif(
    ctx,
    production.id,
    innerX + innerW - 102,
    spotY + 114,
    80,
    palette.accent,
    palette.isLight ? 0.34 : 0.32,
  );

  ctx.textAlign = 'left';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 15px ${F_ENGRAVED}`;
  ctx.fillText(
    `COLLECTOR EDITION  ·  NO.${String(production.order).padStart(2, '0')}`,
    innerX + 32,
    spotY + 44,
  );

  ctx.fillStyle = palette.ink;
  ctx.font = `700 42px ${F_SONGTI}`;
  ctx.fillText(`《${production.musicalTitle}》`, innerX + 20, spotY + 102);

  ctx.fillStyle = palette.subInk;
  ctx.font = `italic 500 26px ${F_EDITORIAL}`;
  const trLines = wrapText(ctx, production.tracksHeadline, innerW - 210, 2);
  trLines.forEach((line, i) => {
    ctx.fillText(line, innerX + 32, spotY + 144 + i * 34);
  });

  const cTop = spotY + 154 + trLines.length * 34;
  ctx.fillStyle = palette.muted;
  ctx.font = `500 19px ${F_SONGTI}`;
  const csLines = wrapText(
    ctx,
    `参演：${production.performers.join('、')}`,
    innerW - 64,
    2,
  );
  csLines.forEach((line, i) => {
    ctx.fillText(line, innerX + 32, cTop + i * 28);
  });

  const divY = cTop + csLines.length * 28 + 18;
  drawOrnamentalRule(
    ctx,
    innerX + 32,
    innerX + innerW - 32,
    divY,
    palette.borderFine,
    palette.accent,
  );

  ctx.fillStyle = palette.ink;
  ctx.font = `400 24px ${F_KAITI}`;
  const qtLines = wrapText(ctx, formatQuote(message, production), innerW - 64, 3);
  qtLines.forEach((line, i) => {
    ctx.fillText(line, innerX + 32, divY + 42 + i * 35);
  });

  // Perforated Tear Line
  const tearY = spotY + spotH + 34;
  ctx.save();
  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(m + 20, tearY);
  ctx.lineTo(width - m - 20, tearY);
  ctx.stroke();
  ctx.restore();

  // Split Two-Column Archival Stub
  const leftStubW = Math.round(innerW * 0.58);
  const splitColX = innerX + leftStubW + 18;

  ctx.save();
  ctx.setLineDash([4, 5]);
  ctx.strokeStyle = palette.borderFine;
  ctx.beginPath();
  ctx.moveTo(splitColX, tearY + 26);
  ctx.lineTo(splitColX, height - m - 26);
  ctx.stroke();
  ctx.restore();

  ctx.textAlign = 'left';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 14px ${F_ENGRAVED}`;
  ctx.fillText('KEEPSAKE HOLDER', innerX, tearY + 52);

  ctx.fillStyle = palette.ink;
  ctx.font = `400 38px ${F_KAITI}`;
  ctx.fillText(audienceId.trim() || '特邀观演人', innerX, tearY + 106);

  ctx.fillStyle = palette.subInk;
  ctx.font = signature.trim()
    ? `500 20px ${F_SONGTI}`
    : `italic 500 21px ${F_EDITORIAL}`;
  const sig = signature.trim() || 'Second Life Theatre · Collector Edition';
  const sigL = wrapText(ctx, sig, leftStubW, 2);
  sigL.forEach((line, i) => {
    ctx.fillText(line, innerX, tearY + 144 + i * 28);
  });

  drawBarcode(
    ctx,
    innerX,
    height - m - 62,
    leftStubW - 10,
    30,
    `${production.id}-${audienceId}-${seatText}`,
    palette.border,
  );

  // Right Column: Troupe Seal + Optional Seat Stamp ONLY if filled
  const rightCenter = splitColX + (innerX + innerW - splitColX) / 2;
  if (seatText.trim()) {
    drawTroupeSeal(ctx, rightCenter, tearY + 76, 40, palette, 0.1);
    drawOptionalSeatStamp(ctx, rightCenter, tearY + 184, seatText, palette, -0.07);
  } else {
    drawTroupeSeal(ctx, rightCenter, tearY + 102, 54, palette, -0.08);
    ctx.textAlign = 'center';
    ctx.fillStyle = palette.muted;
    ctx.font = `600 15px ${F_ENGRAVED}`;
    ctx.fillText('2026 · 12.24', rightCenter, tearY + 194);
    ctx.fillStyle = palette.subInk;
    ctx.font = `500 17px ${F_SONGTI}`;
    ctx.fillText('学术楼 117', rightCenter, tearY + 224);
  }
}

export interface RenderTicketParams {
  playbill: PlaybillData;
  production: MusicalProduction;
  audienceId: string;
  signature: string;
  message: string;
  seatText: string;
  layout: TicketLayoutId;
  paletteId: TicketPaletteId;
  assets: TicketAssetPack;
}

export function renderTheatreTicketCanvas(params: RenderTicketParams): string {
  const width = 840;
  const height = 1380;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const palette =
    TICKET_PALETTES.find((p) => p.id === params.paletteId) ?? TICKET_PALETTES[0];

  if (params.layout === 'cinema') {
    renderCinemaLayout(ctx, width, height, palette, params);
  } else if (params.layout === 'bookplate') {
    renderBookplateLayout(ctx, width, height, palette, params);
  } else {
    renderProsceniumLayout(ctx, width, height, palette, params);
  }

  return canvas.toDataURL('image/png');
}
