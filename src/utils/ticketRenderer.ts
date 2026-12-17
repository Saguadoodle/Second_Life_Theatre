import type { MusicalProduction, PlaybillData } from '../types/playbill';

export type TicketLayoutId = 'proscenium' | 'cinema' | 'bookplate';
export type TicketPaletteId = 'oxblood' | 'navy' | 'umber' | 'plum' | 'vellum';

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
  photoTint: string;
  glow: string;
  curtainDark: string;
  useDuskSky: boolean;
}

export interface TicketAssetPack {
  duskSky: HTMLImageElement | null;
  titleV: HTMLImageElement | null;
  titleChars: HTMLImageElement | null;
  troupeCalligraphy: HTMLImageElement | null;
  fourSeasonsH: HTMLImageElement | null;
  stageArtImg: HTMLImageElement | null;
}

export const TICKET_LAYOUTS: TicketLayoutMeta[] = [
  {
    id: 'proscenium',
    name: '歌剧大幕',
    subtitle: '拱门帷幔 · 经典双联排印',
  },
  {
    id: 'cinema',
    name: '35mm 胶片',
    subtitle: '剧场光影剧照 · 竖排书法',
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
    englishName: 'Velvet Claret',
    isLight: false,
    swatchPrimary: '#52151E',
    swatchAccent: '#E2C38E',
    bgTop: '#330D13',
    bgMid: '#541620',
    bgBottom: '#23080D',
    vignetteEdge: 'rgba(18, 4, 7, 0.44)',
    ink: '#F8F0E4',
    subInk: 'rgba(248, 240, 228, 0.84)',
    muted: 'rgba(235, 218, 198, 0.62)',
    accent: '#E2C38E',
    accentSoft: 'rgba(226, 195, 142, 0.14)',
    border: 'rgba(226, 195, 142, 0.56)',
    borderFine: 'rgba(226, 195, 142, 0.28)',
    cardBg: 'rgba(30, 7, 11, 0.46)',
    sealBg: '#6B1A26',
    sealInk: '#F4DCB2',
    stampColor: '#E8C690',
    notchBg: '#190508',
    filmRail: '#1B070A',
    sprocket: '#57282D',
    photoTint: 'rgba(72, 16, 24, 0.24)',
    glow: 'rgba(224, 152, 98, 0.2)',
    curtainDark: '#26070C',
    useDuskSky: true,
  },
  {
    id: 'navy',
    name: '午夜藏青',
    englishName: 'Midnight Slate',
    isLight: false,
    swatchPrimary: '#22344F',
    swatchAccent: '#DFC9A1',
    bgTop: '#162235',
    bgMid: '#243753',
    bgBottom: '#111A29',
    vignetteEdge: 'rgba(8, 13, 22, 0.46)',
    ink: '#F3EFE7',
    subInk: 'rgba(243, 239, 231, 0.84)',
    muted: 'rgba(216, 214, 212, 0.62)',
    accent: '#DFC9A1',
    accentSoft: 'rgba(223, 201, 161, 0.14)',
    border: 'rgba(223, 201, 161, 0.54)',
    borderFine: 'rgba(223, 201, 161, 0.26)',
    cardBg: 'rgba(13, 22, 36, 0.48)',
    sealBg: '#2C4366',
    sealInk: '#F2E0BD',
    stampColor: '#E5CEA6',
    notchBg: '#0D1420',
    filmRail: '#0F1826',
    sprocket: '#364E70',
    photoTint: 'rgba(24, 42, 68, 0.3)',
    glow: 'rgba(148, 178, 222, 0.16)',
    curtainDark: '#101A2B',
    useDuskSky: false,
  },
  {
    id: 'umber',
    name: '沉木焦糖',
    englishName: 'Warm Chestnut',
    isLight: false,
    swatchPrimary: '#543728',
    swatchAccent: '#E4C192',
    bgTop: '#362319',
    bgMid: '#543728',
    bgBottom: '#261811',
    vignetteEdge: 'rgba(22, 13, 8, 0.44)',
    ink: '#F7EFE2',
    subInk: 'rgba(247, 239, 226, 0.84)',
    muted: 'rgba(232, 214, 194, 0.62)',
    accent: '#E4C192',
    accentSoft: 'rgba(228, 193, 146, 0.14)',
    border: 'rgba(228, 193, 146, 0.56)',
    borderFine: 'rgba(228, 193, 146, 0.28)',
    cardBg: 'rgba(32, 19, 13, 0.46)',
    sealBg: '#69412E',
    sealInk: '#F5DFBE',
    stampColor: '#ECC898',
    notchBg: '#1C110B',
    filmRail: '#1E120C',
    sprocket: '#5C3F30',
    photoTint: 'rgba(68, 42, 28, 0.24)',
    glow: 'rgba(230, 178, 118, 0.2)',
    curtainDark: '#291810',
    useDuskSky: false,
  },
  {
    id: 'plum',
    name: '雾霾绛梅',
    englishName: 'Dusk Plum',
    isLight: false,
    swatchPrimary: '#472C3E',
    swatchAccent: '#E2BEB4',
    bgTop: '#2E1C28',
    bgMid: '#482D3F',
    bgBottom: '#21141D',
    vignetteEdge: 'rgba(18, 9, 15, 0.46)',
    ink: '#F6ECE9',
    subInk: 'rgba(246, 236, 233, 0.84)',
    muted: 'rgba(228, 210, 206, 0.62)',
    accent: '#E2BEB4',
    accentSoft: 'rgba(226, 190, 180, 0.14)',
    border: 'rgba(226, 190, 180, 0.54)',
    borderFine: 'rgba(226, 190, 180, 0.26)',
    cardBg: 'rgba(28, 16, 24, 0.46)',
    sealBg: '#5D364F',
    sealInk: '#F4DBD4',
    stampColor: '#E9C5BC',
    notchBg: '#180E15',
    filmRail: '#1B1018',
    sprocket: '#54374A',
    photoTint: 'rgba(58, 32, 48, 0.28)',
    glow: 'rgba(218, 160, 162, 0.18)',
    curtainDark: '#24141F',
    useDuskSky: false,
  },
  {
    id: 'vellum',
    name: '茶染羊皮',
    englishName: 'Aged Vellum',
    isLight: true,
    swatchPrimary: '#D8C9B0',
    swatchAccent: '#631B22',
    bgTop: '#E2D6C1',
    bgMid: '#D6C6AC',
    bgBottom: '#C9B799',
    vignetteEdge: 'rgba(114, 88, 56, 0.34)',
    ink: '#221613',
    subInk: '#4B352D',
    muted: '#6E5549',
    accent: '#631B22',
    accentSoft: 'rgba(99, 27, 34, 0.08)',
    border: 'rgba(99, 27, 34, 0.48)',
    borderFine: 'rgba(112, 84, 52, 0.36)',
    cardBg: 'rgba(246, 238, 224, 0.44)',
    sealBg: '#611920',
    sealInk: '#F1E6D2',
    stampColor: '#6E1B22',
    notchBg: '#AE9B7E',
    filmRail: '#261B16',
    sprocket: '#D9C9B0',
    photoTint: 'rgba(130, 98, 66, 0.18)',
    glow: 'rgba(255, 248, 234, 0.44)',
    curtainDark: '#59171D',
    useDuskSky: false,
  },
];

// Pure editorial, calligraphic, and engraved serif stacks (ZERO Heiti!)
const F_ENGRAVED = '"Cinzel", "Cormorant Garamond", "Baskerville", "Georgia", serif';
const F_EDITORIAL = '"Cormorant Garamond", "Songti SC", "STSong", "Noto Serif SC", "SimSun", serif';
const F_SONGTI = '"Songti SC", "STSong", "Noto Serif SC", "FangSong", "SimSun", serif';
const F_KAITI = '"Kaiti SC", "STKaiti", "BiauKai", "KaiTi", "Songti SC", serif';

/** Map each musical to its cohesive art-directed theatre stage photography (NOT clashing pop posters!) */
export function getStageArtForProduction(production: MusicalProduction): string {
  if (production.id === 'fengsheng' || production.id === 'die' || production.id === 'xianyiren' || production.id === 'taduici') {
    return production.id === 'die' || production.id === 'taduici'
      ? './media/acts/theatre-still.jpg'
      : './media/acts/act2-oriental.jpg';
  }
  if (production.id === 'waiting-on-a-wish') {
    return './media/acts/intermission-wish.jpg';
  }
  if (production.id === 'rouge-et-noir' || production.id === 'mozart-opera-rock' || production.id === 'man-of-la-mancha') {
    return './media/acts/theatre-still.jpg';
  }
  return './media/acts/act1-overture.jpg';
}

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
      imgData.data[i + 1] = Math.max(0, v - 5);
      imgData.data[i + 2] = Math.max(0, v - 10);
      imgData.data[i + 3] = 14;
    }
    g.putImageData(imgData, 0, 0);
  }
  cachedDarkGrain = c;
  return c;
}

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
      imgData.data[i] = 138 + (v % 46);
      imgData.data[i + 1] = 112 + (v % 38);
      imgData.data[i + 2] = 78 + (v % 32);
      imgData.data[i + 3] = 22;
    }
    g.putImageData(imgData, 0, 0);

    for (let i = 0; i < 60; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const x = (seed >>> 16) % 240;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const y = (seed >>> 16) % 240;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const ang = ((seed >>> 16) % 360) * (Math.PI / 180);
      const len = 5 + ((seed >>> 8) % 14);
      g.strokeStyle =
        i % 3 === 0 ? 'rgba(92, 66, 38, 0.13)' : 'rgba(255, 249, 236, 0.22)';
      g.lineWidth = 0.7;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      g.stroke();
    }
    for (let i = 0; i < 20; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const x = (seed >>> 16) % 240;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const y = (seed >>> 16) % 240;
      g.fillStyle = 'rgba(116, 82, 48, 0.13)';
      g.beginPath();
      g.arc(x, y, 0.8 + (i % 2) * 0.7, 0, Math.PI * 2);
      g.fill();
    }
  }
  cachedVellumTexture = c;
  return c;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const ir = img.naturalWidth / img.naturalHeight;
  const br = w / h;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;
  if (ir > br) {
    sw = img.naturalHeight * br;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / br;
    sy = (img.naturalHeight - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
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
  directWhite = false,
) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  if (directWhite) {
    // Original calligraphy sprites are pure white RGBA; drawing directly skips offscreen
    // compositing entirely for 100% reliability on iOS Safari / WeChat WebView.
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();
    return;
  }
  const off = document.createElement('canvas');
  off.width = Math.max(1, Math.round(dw));
  off.height = Math.max(1, Math.round(dh));
  const octx = off.getContext('2d');
  if (!octx) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();
    return;
  }
  octx.clearRect(0, 0, off.width, off.height);
  octx.drawImage(img, 0, 0, off.width, off.height);
  octx.globalCompositeOperation = 'source-atop';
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
        // Keep closing punctuation attached to the current line without breaking prematurely
        current += tok;
      } else {
        lines.push(current.trimEnd());
        current = tok;
        if (lines.length >= maxLines) break;
      }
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

/** Optional vintage box-office stamp — drawn ONLY when audience enters seatText */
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

  ctx.fillStyle = palette.isLight
    ? 'rgba(110, 27, 34, 0.07)'
    : 'rgba(232, 204, 156, 0.09)';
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
  grad.addColorStop(0.48, palette.bgMid);
  grad.addColorStop(1, palette.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  if (palette.useDuskSky && duskSky && duskSky.complete && duskSky.naturalWidth > 0) {
    ctx.save();
    ctx.globalAlpha = 0.24;
    drawCoverImage(ctx, duskSky, 0, 0, width, height);
    ctx.restore();
  }

  // Luminous soft stage spotlight in upper-center
  const glow = ctx.createRadialGradient(
    width * 0.5,
    height * 0.3,
    24,
    width * 0.5,
    height * 0.3,
    560,
  );
  glow.addColorStop(0, palette.glow);
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Tactile paper fibers or dark velvet micro-grain
  const tex = palette.isLight ? getAgedVellumTexture() : getDarkVelvetGrain();
  const pattern = ctx.createPattern(tex, 'repeat');
  if (pattern) {
    ctx.save();
    ctx.globalAlpha = palette.isLight ? 0.92 : 0.38;
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  // Subtle edge vignette for dimensional depth
  const vig = ctx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    width * 0.28,
    width * 0.5,
    height * 0.5,
    height * 0.74,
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
   LAYOUT 1 · 歌剧大幕 (Pure Architectural Typography + Proscenium Arch + Wax Seal)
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

  // Subtle draped velvet curtain folds at top corners
  ctx.save();
  ctx.fillStyle = palette.curtainDark;
  ctx.globalAlpha = palette.isLight ? 0.1 : 0.48;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(310, 0);
  ctx.quadraticCurveTo(170, 120, 0, 265);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(width, 0);
  ctx.lineTo(width - 310, 0);
  ctx.quadraticCurveTo(width - 170, 120, width, 265);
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
      0.92,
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
      0.92,
      !palette.isLight,
    );
  }

  drawOrnamentalRule(ctx, 118, width - 118, 210, palette.borderFine, palette.accent);

  ctx.save();
  ctx.textAlign = 'center';
  if (!palette.isLight) {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.36)';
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

  // Pure Editorial Musical Spotlight Card (with refined ghosted italic numeral)
  const cardX = 92;
  const cardY = 504;
  const cardW = width - 184;
  const cardH = 432;

  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(cardX, cardY, cardW, cardH);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.1;
  ctx.strokeRect(cardX, cardY, cardW, cardH);

  // Subtle museum-grade italic serif numeral watermark
  ctx.save();
  ctx.textAlign = 'right';
  ctx.fillStyle = palette.accent;
  ctx.globalAlpha = palette.isLight ? 0.1 : 0.11;
  ctx.font = `italic 500 196px ${F_EDITORIAL}`;
  ctx.fillText(
    String(production.order).padStart(2, '0'),
    cardX + cardW - 26,
    cardY + 180,
  );
  ctx.restore();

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
  const trackLines = wrapText(ctx, production.tracksHeadline, cardW - 150, 2);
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
  const sigMaxW = seatText.trim() ? stubW - 236 : stubW - 140;
  ctx.fillText(wrapText(ctx, sigText, sigMaxW, 1)[0] ?? '', stubX, tearY + 144);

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
   LAYOUT 2 · 35mm 胶片放映 (Fine-Art Theatre Stage Photography + Vertical PSD Calligraphy)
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

  ctx.save();
  ctx.fillStyle = palette.accent;
  ctx.globalAlpha = 0.65;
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

  // Top Widescreen Fine-Art Theatre Photography Frame (cohesive darkroom art-directed stage photos, NOT loud pop posters!)
  const frameX = innerX;
  const frameY = 86;
  const frameW = innerW;
  const frameH = 336;

  ctx.fillStyle = '#0D0608';
  ctx.fillRect(frameX, frameY, frameW, frameH);

  if (
    assets.stageArtImg &&
    assets.stageArtImg.complete &&
    assets.stageArtImg.naturalWidth > 0
  ) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(frameX + 6, frameY + 6, frameW - 12, frameH - 12);
    ctx.clip();
    drawCoverImage(
      ctx,
      assets.stageArtImg,
      frameX + 6,
      frameY + 6,
      frameW - 12,
      frameH - 12,
    );
    // Palette-harmonizing soft color glaze so the theatre photography blends seamlessly with every finish!
    ctx.fillStyle = palette.photoTint;
    ctx.fillRect(frameX + 6, frameY + 6, frameW - 12, frameH - 12);

    const scrim = ctx.createLinearGradient(0, frameY + frameH - 120, 0, frameY + frameH);
    scrim.addColorStop(0, 'transparent');
    scrim.addColorStop(1, 'rgba(10, 5, 6, 0.84)');
    ctx.fillStyle = scrim;
    ctx.fillRect(frameX + 6, frameY + frameH - 120, frameW - 12, 114);
    ctx.restore();
  }

  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(frameX, frameY, frameW, frameH);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FAF2E6';
  ctx.font = `600 24px ${F_SONGTI}`;
  ctx.fillText(`《${production.musicalTitle}》`, frameX + 20, frameY + frameH - 22);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#E5C68E';
  ctx.font = `italic 500 20px ${F_EDITORIAL}`;
  ctx.fillText(
    `${playbill.dateYear}.${playbill.dateDay} · ${playbill.timeText}`,
    frameX + frameW - 24,
    frameY + frameH - 24,
  );

  // Middle Asymmetric Stage: Left = Official PSD Vertical Calligraphy Scroll + Right = Editorial Copy
  const midY = frameY + frameH + 34;
  const midH = 524;
  const calligColW = 192;

  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(innerX, midY, calligColW, midH);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(innerX, midY, calligColW, midH);
  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 0.8;
  ctx.strokeRect(innerX + 6, midY + 6, calligColW - 12, midH - 12);

  if (assets.titleV && assets.titleV.complete && assets.titleV.naturalWidth > 0) {
    const padV = 18;
    const scale = Math.min(
      (calligColW - 22) / assets.titleV.naturalWidth,
      (midH - padV * 2) / assets.titleV.naturalHeight,
    );
    const dw = assets.titleV.naturalWidth * scale;
    const dh = assets.titleV.naturalHeight * scale;
    ctx.save();
    if (!palette.isLight) {
      ctx.shadowColor = palette.glow;
      ctx.shadowBlur = 12;
    }
    drawTintedSprite(
      ctx,
      assets.titleV,
      palette.ink,
      innerX + (calligColW - dw) / 2,
      midY + (midH - dh) / 2,
      dw,
      dh,
      0.96,
      !palette.isLight,
    );
    ctx.restore();
  } else {
    // Immediate vertical Kaiti fallback so the calligraphy scroll is never empty even while loading
    ctx.save();
    ctx.fillStyle = palette.ink;
    ctx.textAlign = 'center';
    ctx.font = `400 54px ${F_KAITI}`;
    const chars = ['第', '二', '人', '生', '剧', '场'];
    chars.forEach((ch, idx) => {
      ctx.fillText(ch, innerX + calligColW / 2, midY + 86 + idx * 76);
    });
    ctx.restore();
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
  const lineH = 33;
  const totalTextH = qLines.length * lineH;
  const textStartY = qBoxY + Math.max(36, (qBoxH - totalTextH) / 2 + 24);
  qLines.forEach((line, i) => {
    ctx.fillText(line, rightX + 18, textStartY + i * lineH);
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
  const sigMaxW = seatText.trim() ? innerW - 232 : innerW - 130;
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
   LAYOUT 3 · 活版藏书票 (Pure 1920s Art Deco Letterpress + Ghost Italic Numeral + Optional Seat Stamp)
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
      0.9,
      !palette.isLight,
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

  if (assets.titleChars && assets.titleChars.complete && assets.titleChars.naturalWidth > 0) {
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
      0.96,
    );
  } else {
    // Guaranteed vertical Kaiti fallback so cartouche is never empty
    ctx.save();
    ctx.fillStyle = palette.accent;
    ctx.textAlign = 'center';
    ctx.font = `400 36px ${F_KAITI}`;
    const chars = ['第', '二', '人', '生', '剧', '场'];
    chars.forEach((ch, idx) => {
      ctx.fillText(ch, innerX + cartoucheW / 2, splitY + 54 + idx * 44);
    });
    ctx.restore();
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

  // Center Collector Spotlight — pure typographic luxury with giant ghosted italic numeral
  const spotY = splitY + splitH + 28;
  const spotH = 386;

  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(innerX, spotY, innerW, spotH);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(innerX, spotY, innerW, spotH);

  ctx.save();
  ctx.textAlign = 'right';
  ctx.fillStyle = palette.accent;
  ctx.globalAlpha = palette.isLight ? 0.11 : 0.13;
  ctx.font = `italic 500 210px ${F_EDITORIAL}`;
  ctx.fillText(
    String(production.order).padStart(2, '0'),
    innerX + innerW - 24,
    spotY + 186,
  );
  ctx.restore();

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
  const trLines = wrapText(ctx, production.tracksHeadline, innerW - 140, 2);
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
  const leftStubW = Math.round(innerW * 0.56);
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
