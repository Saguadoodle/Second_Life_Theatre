import type { MusicalProduction, PlaybillData } from '../types/playbill';

export type TicketLayoutId = 'proscenium' | 'cinema' | 'bookplate';
export type TicketPaletteId = 'velvet' | 'midnight' | 'emerald' | 'parchment' | 'rose';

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
  stillImg: HTMLImageElement | null;
}

export const TICKET_LAYOUTS: TicketLayoutMeta[] = [
  {
    id: 'proscenium',
    name: '歌剧大幕',
    subtitle: '拱门帷幔 · 烫金团徽双联票',
  },
  {
    id: 'cinema',
    name: '35mm 胶片',
    subtitle: '剧照放映窗 · 竖排手写书法',
  },
  {
    id: 'bookplate',
    name: '活版藏书票',
    subtitle: '切角装饰艺术 · 分栏典藏票',
  },
];

export const TICKET_PALETTES: TicketPalette[] = [
  {
    id: 'velvet',
    name: '绯红丝绒',
    englishName: 'Crimson Velvet',
    isLight: false,
    swatchPrimary: '#6B121A',
    swatchAccent: '#E7C88E',
    bgTop: '#26060A',
    bgMid: '#5B1018',
    bgBottom: '#120406',
    ink: '#FDF7EE',
    subInk: 'rgba(253, 247, 238, 0.82)',
    muted: 'rgba(253, 247, 238, 0.58)',
    accent: '#E9CA92',
    accentSoft: 'rgba(233, 202, 146, 0.22)',
    border: 'rgba(233, 202, 146, 0.62)',
    borderFine: 'rgba(233, 202, 146, 0.28)',
    cardBg: 'rgba(18, 4, 7, 0.48)',
    sealBg: '#8E1722',
    sealInk: '#F6DFB0',
    notchBg: '#090304',
    filmRail: '#0B0607',
    sprocket: '#452824',
    glow: 'rgba(222, 142, 76, 0.22)',
    curtainDark: '#230407',
    curtainMid: '#4A0B12',
    useDuskSky: true,
  },
  {
    id: 'midnight',
    name: '午夜金箔',
    englishName: 'Midnight Gilded',
    isLight: false,
    swatchPrimary: '#132645',
    swatchAccent: '#E7C47E',
    bgTop: '#081122',
    bgMid: '#132747',
    bgBottom: '#060A15',
    ink: '#F6F2EA',
    subInk: 'rgba(246, 242, 234, 0.8)',
    muted: 'rgba(246, 242, 234, 0.56)',
    accent: '#E7C47E',
    accentSoft: 'rgba(231, 196, 126, 0.2)',
    border: 'rgba(231, 196, 126, 0.58)',
    borderFine: 'rgba(231, 196, 126, 0.25)',
    cardBg: 'rgba(7, 15, 31, 0.54)',
    sealBg: '#193560',
    sealInk: '#F4D89C',
    notchBg: '#040811',
    filmRail: '#050912',
    sprocket: '#283A5C',
    glow: 'rgba(128, 174, 242, 0.18)',
    curtainDark: '#060E1D',
    curtainMid: '#102342',
    useDuskSky: false,
  },
  {
    id: 'emerald',
    name: '祖母绿剧场',
    englishName: 'Emerald Opera',
    isLight: false,
    swatchPrimary: '#123D33',
    swatchAccent: '#E8C88E',
    bgTop: '#071D18',
    bgMid: '#133E34',
    bgBottom: '#05120F',
    ink: '#F8F2E7',
    subInk: 'rgba(248, 242, 231, 0.82)',
    muted: 'rgba(248, 242, 231, 0.56)',
    accent: '#E8C88E',
    accentSoft: 'rgba(232, 200, 142, 0.2)',
    border: 'rgba(232, 200, 142, 0.58)',
    borderFine: 'rgba(232, 200, 142, 0.25)',
    cardBg: 'rgba(5, 22, 18, 0.54)',
    sealBg: '#185042',
    sealInk: '#F3D9A6',
    notchBg: '#040D0B',
    filmRail: '#05100D',
    sprocket: '#254C42',
    glow: 'rgba(218, 186, 114, 0.17)',
    curtainDark: '#061A15',
    curtainMid: '#11382F',
    useDuskSky: false,
  },
  {
    id: 'parchment',
    name: '象牙宣纸',
    englishName: 'Ivory Letterpress',
    isLight: true,
    swatchPrimary: '#F4EADA',
    swatchAccent: '#861922',
    bgTop: '#FAF5EA',
    bgMid: '#F3E9D6',
    bgBottom: '#EAE0CB',
    ink: '#241416',
    subInk: '#593638',
    muted: '#7E5E59',
    accent: '#861922',
    accentSoft: 'rgba(134, 25, 34, 0.09)',
    border: 'rgba(134, 25, 34, 0.44)',
    borderFine: 'rgba(154, 116, 66, 0.34)',
    cardBg: 'rgba(134, 25, 34, 0.055)',
    sealBg: '#861922',
    sealInk: '#FAF3E7',
    notchBg: '#DDD0BC',
    filmRail: '#261816',
    sprocket: '#E9DCC7',
    glow: 'rgba(168, 122, 68, 0.14)',
    curtainDark: '#821720',
    curtainMid: '#A52731',
    useDuskSky: false,
  },
  {
    id: 'rose',
    name: '玫瑰银幕',
    englishName: 'Dusty Rose Cinema',
    isLight: true,
    swatchPrimary: '#EED9D5',
    swatchAccent: '#5C1828',
    bgTop: '#F8ECE9',
    bgMid: '#EFDBD7',
    bgBottom: '#E6CCC7',
    ink: '#3A111C',
    subInk: '#6B3340',
    muted: '#8D5C66',
    accent: '#7D2236',
    accentSoft: 'rgba(125, 34, 54, 0.09)',
    border: 'rgba(104, 28, 44, 0.42)',
    borderFine: 'rgba(154, 82, 96, 0.34)',
    cardBg: 'rgba(255, 250, 248, 0.62)',
    sealBg: '#6B1C2E',
    sealInk: '#FCEFE9',
    notchBg: '#D8BDBA',
    filmRail: '#2C131A',
    sprocket: '#EBD7D3',
    glow: 'rgba(255, 244, 240, 0.52)',
    curtainDark: '#6A1C2E',
    curtainMid: '#8C3045',
    useDuskSky: false,
  },
];

// Editorial & calligraphic font stacks — ZERO Heiti (黑体 / sans-serif) anywhere on the ticket!
const F_ENGRAVED = '"Cinzel", "Cormorant Garamond", "Baskerville", "Georgia", serif';
const F_EDITORIAL = '"Cormorant Garamond", "Songti SC", "STSong", "Noto Serif SC", "SimSun", serif';
const F_SONGTI = '"Songti SC", "STSong", "Noto Serif SC", "FangSong", "SimSun", serif';
const F_KAITI = '"Kaiti SC", "STKaiti", "BiauKai", "KaiTi", "Songti SC", serif';

/** Map any of the 11 musical productions to its best matching still photograph */
export function getStillSrcForProduction(production: MusicalProduction): string {
  const byId: Record<string, string> = {
    'sound-of-music': './media/film/film-3-sound.jpg',
    'rouge-et-noir': './media/film/film-2-rouge.jpg',
    'man-of-la-mancha': './media/film/film-5-mancha.jpg',
    fengsheng: './media/film/film-4-fengsheng.jpg',
    die: './media/film/film-1-die.jpg',
    'waiting-on-a-wish': './media/acts/intermission-wish.jpg',
  };
  if (byId[production.id]) return byId[production.id];
  if (production.order <= 6) return './media/acts/act1-overture.jpg';
  if (production.order === 7) return './media/acts/intermission-wish.jpg';
  return './media/acts/act2-oriental.jpg';
}

let cachedGrainCanvas: HTMLCanvasElement | null = null;
function getGrainTexture(): HTMLCanvasElement {
  if (cachedGrainCanvas) return cachedGrainCanvas;
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 160;
  const g = c.getContext('2d');
  if (g) {
    const imgData = g.createImageData(160, 160);
    let seed = 918273645;
    for (let i = 0; i < imgData.data.length; i += 4) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const v = (seed >>> 24) & 0xff;
      imgData.data[i] = v;
      imgData.data[i + 1] = v;
      imgData.data[i + 2] = v;
      imgData.data[i + 3] = 13;
    }
    g.putImageData(imgData, 0, 0);
  }
  cachedGrainCanvas = c;
  return c;
}

/** Tint a transparent calligraphy PNG cleanly onto an offscreen canvas */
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

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const tokens = text.trim().match(/\n|[ \t]+|[A-Za-z0-9À-ÿœŒ’'-]+|[^\s]/gu) ?? [];
  const leadingForbidden = new Set([
    '、',
    '，',
    '。',
    '；',
    '：',
    '！',
    '？',
    '”',
    '》',
    ',',
    '.',
    ';',
    '!',
    '?',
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
  drawFourPointStar(ctx, mid, y, 7, 2.2, starColor);
  ctx.fillStyle = starColor;
  ctx.beginPath();
  ctx.arc(mid - 13, y, 1.8, 0, Math.PI * 2);
  ctx.arc(mid + 13, y, 1.8, 0, Math.PI * 2);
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
  angle = -0.14,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  // Outer scalloped / double ring
  ctx.fillStyle = palette.sealBg;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = palette.sealInk;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, radius - 5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.arc(0, 0, radius - 11, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Center text (generous padding inside dashed inner ring)
  ctx.fillStyle = palette.sealInk;
  ctx.textAlign = 'center';
  ctx.font = `600 ${Math.round(radius * 0.16)}px ${F_ENGRAVED}`;
  ctx.fillText('FOUR SEASONS', 0, -radius * 0.28);

  ctx.font = `700 ${Math.round(radius * 0.25)}px ${F_SONGTI}`;
  ctx.fillText('四季剧团', 0, radius * 0.09);

  ctx.font = `600 ${Math.round(radius * 0.175)}px ${F_ENGRAVED}`;
  ctx.fillText('2026 · 12.24', 0, radius * 0.42);

  drawFourPointStar(ctx, -radius * 0.62, 0, 3.8, 1.3, palette.sealInk);
  drawFourPointStar(ctx, radius * 0.62, 0, 3.8, 1.3, palette.sealInk);

  ctx.restore();
}

function drawBarcode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  serial: string,
  color: string,
) {
  ctx.save();
  ctx.fillStyle = color;
  let bx = x;
  let seed = parseInt(serial.slice(-4), 10) || 2026;
  while (bx < x + w - 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const bw = 1.8 + (seed % 4);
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
    ctx.globalAlpha = 0.36;
    drawCoverImage(ctx, duskSky, 0, 0, width, height);
    ctx.restore();
  }

  // Ambient theatre spotlight glow
  const glow = ctx.createRadialGradient(
    width * 0.5,
    height * 0.26,
    24,
    width * 0.5,
    height * 0.26,
    520,
  );
  glow.addColorStop(0, palette.glow);
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Subtle tactile paper/velvet micro-grain
  const pattern = ctx.createPattern(getGrainTexture(), 'repeat');
  if (pattern) {
    ctx.save();
    ctx.globalAlpha = palette.isLight ? 0.45 : 0.32;
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }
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
   LAYOUT 1 · 歌剧大幕 (Proscenium Arch + Draped Curtains + Troupe Foil Seal)
   ========================================================================= */
function renderProsceniumLayout(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  palette: TicketPalette,
  params: RenderTicketParams,
) {
  const { playbill, production, audienceId, signature, message, seat, assets } =
    params;

  drawBasePaper(ctx, width, height, palette, assets.duskSky);

  // Subtle draped theatre curtain folds at top-left & top-right corners
  ctx.save();
  ctx.fillStyle = palette.curtainDark;
  ctx.globalAlpha = palette.isLight ? 0.14 : 0.62;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(340, 0);
  ctx.quadraticCurveTo(185, 130, 0, 290);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(width, 0);
  ctx.lineTo(width - 340, 0);
  ctx.quadraticCurveTo(width - 185, 130, width, 290);
  ctx.closePath();
  ctx.fill();

  // Secondary lighter curtain swag fold
  ctx.fillStyle = palette.curtainMid;
  ctx.globalAlpha = palette.isLight ? 0.12 : 0.46;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(250, 0);
  ctx.quadraticCurveTo(130, 95, 0, 195);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(width, 0);
  ctx.lineTo(width - 250, 0);
  ctx.quadraticCurveTo(width - 130, 95, width, 195);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Outer & inner proscenium arch frame
  const mx = 42;
  const my = 42;
  const fw = width - mx * 2;
  const fh = height - my * 2;

  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 2;
  ctx.strokeRect(mx, my, fw, fh);

  // Inner arched opera frame (top dome curve)
  const inset = 14;
  const ix = mx + inset;
  const iy = my + inset;
  const iw = fw - inset * 2;
  const ih = fh - inset * 2;
  const archR = 128;

  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(ix, iy + ih);
  ctx.lineTo(ix, iy + archR);
  ctx.quadraticCurveTo(ix, iy, ix + archR, iy);
  ctx.lineTo(ix + iw - archR, iy);
  ctx.quadraticCurveTo(ix + iw, iy, ix + iw, iy + archR);
  ctx.lineTo(ix + iw, iy + ih);
  ctx.closePath();
  ctx.stroke();

  // Corner star diamonds
  drawFourPointStar(ctx, mx + 26, my + 26, 7, 2.2, palette.accent);
  drawFourPointStar(ctx, width - mx - 26, my + 26, 7, 2.2, palette.accent);
  drawFourPointStar(ctx, mx + 26, height - my - 26, 7, 2.2, palette.accent);
  drawFourPointStar(ctx, width - mx - 26, height - my - 26, 7, 2.2, palette.accent);

  // Top center handwritten "/ Four Seasons /" from PSD
  if (assets.fourSeasonsH) {
    const fsW = 190;
    const fsH = (assets.fourSeasonsH.naturalHeight / assets.fourSeasonsH.naturalWidth) * fsW;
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

  // Genuine PSD Troupe Calligraphy "上海电力大学 · 校四季音乐剧团"
  if (assets.troupeCalligraphy) {
    const tW = 420;
    const tH =
      (assets.troupeCalligraphy.naturalHeight / assets.troupeCalligraphy.naturalWidth) * tW;
    drawTintedSprite(
      ctx,
      assets.troupeCalligraphy,
      palette.subInk,
      (width - tW) / 2,
      146,
      tW,
      tH,
      0.92,
    );
  } else {
    ctx.fillStyle = palette.subInk;
    ctx.textAlign = 'center';
    ctx.font = `600 22px ${F_SONGTI}`;
    ctx.fillText(`${playbill.university} · ${playbill.troupeName}`, width / 2, 174);
  }

  drawOrnamentalRule(ctx, 118, width - 118, 212, palette.borderFine, palette.accent);

  // Main Show Title (Kaiti calligraphic display — zero Heiti)
  ctx.save();
  ctx.textAlign = 'center';
  if (!palette.isLight) {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 4;
  }
  ctx.fillStyle = palette.ink;
  ctx.font = `400 72px ${F_KAITI}`;
  ctx.fillText(`《${playbill.title}》`, width / 2, 304);
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 18px ${F_ENGRAVED}`;
  ctx.fillText('SECOND LIFE THEATRE  ·  MUSICAL GALA', width / 2, 344);

  // Classic Poster Date Lockup (centered editorial band)
  const dateY = 426;
  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(100, dateY - 52);
  ctx.lineTo(width - 100, dateY - 52);
  ctx.moveTo(100, dateY + 46);
  ctx.lineTo(width - 100, dateY + 46);
  ctx.stroke();

  // Left: 2026 · 音乐剧专场展演
  ctx.textAlign = 'right';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 17px ${F_ENGRAVED}`;
  ctx.fillText('YEAR 2026 · THU', width / 2 - 126, dateY - 12);
  ctx.fillStyle = palette.subInk;
  ctx.font = `500 19px ${F_SONGTI}`;
  ctx.fillText(playbill.subtitle, width / 2 - 126, dateY + 20);

  // Center huge Cormorant Garamond 12.24
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.ink;
  ctx.font = `600 74px ${F_EDITORIAL}`;
  ctx.fillText(playbill.dateDay, width / 2, dateY + 20);

  // Right: EVENING 18:15 · 学术楼 117
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 17px ${F_ENGRAVED}`;
  ctx.fillText('EVENING 18:15', width / 2 + 126, dateY - 12);
  ctx.fillStyle = palette.subInk;
  ctx.font = `500 19px ${F_SONGTI}`;
  ctx.fillText('临港校区 · 学术楼117', width / 2 + 126, dateY + 20);

  // Musical Spotlight Card
  const cardX = 92;
  const cardY = 508;
  const cardW = width - 184;
  const cardH = 428;

  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(cardX, cardY, cardW, cardH);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(cardX, cardY, cardW, cardH);

  // Delicate inner top & bottom gold corner brackets
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 2.5;
  const bLen = 22;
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

  // Divider inside musical box
  const qLineY = castY + castLines.length * 28 + 20;
  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cardX + 34, qLineY);
  ctx.lineTo(cardX + cardW - 34, qLineY);
  ctx.stroke();

  // Audience quote in Kaiti
  ctx.fillStyle = palette.ink;
  ctx.font = `400 25px ${F_KAITI}`;
  const quoteLines = wrapText(ctx, formatQuote(message, production), cardW - 68, 4);
  quoteLines.forEach((line, i) => {
    ctx.fillText(line, cardX + 34, qLineY + 44 + i * 36);
  });

  // Embossed circular troupe wax/foil seal overlapping top-right corner of card
  drawTroupeSeal(ctx, cardX + cardW - 36, cardY + 48, 56, palette, 0.14);

  // Perforated tear-off divider + semicircular theatre notches
  const tearY = 986;
  ctx.save();
  ctx.setLineDash([9, 8]);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.8;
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
  ctx.font = `600 15px ${F_ENGRAVED}`;
  ctx.fillText('ADMIT ONE  ·  AUDIENCE KEEPSAKE STUB', stubX, tearY + 52);

  ctx.fillStyle = palette.ink;
  ctx.font = `400 38px ${F_KAITI}`;
  ctx.fillText(audienceId.trim() || '特邀观演人', stubX, tearY + 108);

  ctx.fillStyle = palette.subInk;
  ctx.font = signature.trim()
    ? `500 21px ${F_SONGTI}`
    : `italic 500 22px ${F_EDITORIAL}`;
  const sigText =
    signature.trim() || 'Live Another Life Tonight · 校四季音乐剧团';
  const sigLine = wrapText(ctx, sigText, stubW, 1)[0] ?? '';
  ctx.fillText(sigLine, stubX, tearY + 148);

  const metaY = tearY + 206;
  ctx.strokeStyle = palette.borderFine;
  ctx.beginPath();
  ctx.moveTo(stubX, metaY - 26);
  ctx.lineTo(stubX + stubW, metaY - 26);
  ctx.stroke();

  const cols = [
    { label: 'HALL / 剧场', value: '学术楼 117' },
    { label: 'SEAT / 席位', value: `${seat.row}排 ${seat.seat}座` },
    { label: 'SERIAL / 编号', value: seat.serial },
  ];
  cols.forEach((col, i) => {
    const cx = stubX + i * (stubW / 3);
    ctx.fillStyle = palette.muted;
    ctx.font = `600 13px ${F_ENGRAVED}`;
    ctx.fillText(col.label, cx, metaY);
    ctx.fillStyle = palette.ink;
    ctx.font = `600 23px ${F_EDITORIAL}`;
    ctx.fillText(col.value, cx, metaY + 34);
  });

  drawBarcode(ctx, stubX, height - 116, stubW, 30, seat.serial, palette.border);
}

/* =========================================================================
   LAYOUT 2 · 35mm 胶片放映 (Dual Film Sprockets + Real Show Still + Vertical PSD Calligraphy)
   ========================================================================= */
function renderCinemaLayout(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  palette: TicketPalette,
  params: RenderTicketParams,
) {
  const { playbill, production, audienceId, signature, message, seat, assets } =
    params;

  drawBasePaper(ctx, width, height, palette, assets.duskSky);

  // Dual 35mm cinema film rails on left & right edges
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

  // Sprocket perforations down both rails
  ctx.fillStyle = palette.sprocket;
  for (let y = 24; y < height - 24; y += 54) {
    ctx.beginPath();
    ctx.roundRect(18, y, 26, 30, 5);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(width - railW + 18, y, 26, 30, 5);
    ctx.fill();
  }

  // Authentic rotated 35mm Kodak-style edge numbers along inner margins
  ctx.save();
  ctx.fillStyle = palette.accent;
  ctx.globalAlpha = 0.65;
  ctx.font = `600 12px ${F_ENGRAVED}`;
  ctx.textAlign = 'center';
  const marks = ['FS-26 · 35MM', '12.24 · 18:15', `FRAME ${String(production.order).padStart(2, '0')}A`, 'SECOND LIFE'];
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

  // Top Film Frame Header Bar
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 15px ${F_ENGRAVED}`;
  ctx.fillText('35MM CINEMA PLAYBILL · FOUR SEASONS', innerX, 66);

  ctx.textAlign = 'right';
  ctx.fillStyle = palette.muted;
  ctx.font = `600 15px ${F_ENGRAVED}`;
  ctx.fillText(`REEL ${String(production.order).padStart(2, '0')} / 11`, innerX + innerW, 66);

  // Top Widescreen Film Still Window
  const stillX = innerX;
  const stillY = 86;
  const stillW = innerW;
  const stillH = 344;

  ctx.fillStyle = '#090607';
  ctx.fillRect(stillX, stillY, stillW, stillH);

  if (assets.stillImg && assets.stillImg.complete && assets.stillImg.naturalWidth > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(stillX + 6, stillY + 6, stillW - 12, stillH - 12);
    ctx.clip();
    drawCoverImage(ctx, assets.stillImg, stillX + 6, stillY + 6, stillW - 12, stillH - 12);

    // Subtle cinema bottom scrim so caption badge is crisp
    const scrim = ctx.createLinearGradient(0, stillY + stillH - 120, 0, stillY + stillH);
    scrim.addColorStop(0, 'transparent');
    scrim.addColorStop(1, 'rgba(8, 4, 5, 0.82)');
    ctx.fillStyle = scrim;
    ctx.fillRect(stillX + 6, stillY + stillH - 120, stillW - 12, 114);
    ctx.restore();
  }

  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(stillX, stillY, stillW, stillH);

  // Cinema still caption overlay
  ctx.textAlign = 'left';
  ctx.fillStyle = '#FBF4EA';
  ctx.font = `600 22px ${F_SONGTI}`;
  ctx.fillText(`《${production.musicalTitle}》`, stillX + 18, stillY + stillH - 22);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#E8C98F';
  ctx.font = `italic 500 20px ${F_EDITORIAL}`;
  ctx.fillText(
    `${playbill.dateYear}.${playbill.dateDay} · ${playbill.timeText}`,
    stillX + stillW - 22,
    stillY + stillH - 24,
  );

  // Middle Asymmetric Stage: Left = Genuine PSD Vertical Calligraphy "第二人生剧场" + Right = Editorial Copy
  const midY = stillY + stillH + 34;
  const midH = 516;
  const calligColW = 196;

  // Vertical calligraphy column frame
  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(innerX, midY, calligColW, midH);
  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 1;
  ctx.strokeRect(innerX, midY, calligColW, midH);

  if (assets.titleV) {
    const padV = 18;
    const availH = midH - padV * 2;
    const availW = calligColW - 16;
    const scale = Math.min(
      availW / assets.titleV.naturalWidth,
      availH / assets.titleV.naturalHeight,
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
      0.96,
    );
  }

  // Right Editorial Column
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
  ctx.fillText(`${playbill.dateYear} · ${playbill.weekday} 晚 ${playbill.timeText}`, rightX + 148, midY + 62);
  ctx.fillStyle = palette.muted;
  ctx.font = `500 17px ${F_SONGTI}`;
  ctx.fillText('上海电力大学临港校区 学术楼117', rightX, midY + 120);

  drawOrnamentalRule(ctx, rightX, rightX + rightW, midY + 146, palette.borderFine, palette.accent);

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
  const cLines = wrapText(ctx, `参演：${production.performers.join('、')}`, rightW, 2);
  cLines.forEach((line, i) => {
    ctx.fillText(line, rightX, castTop + i * 28);
  });

  // Quote panel inside right column
  const qBoxY = castTop + cLines.length * 28 + 20;
  const qBoxH = midY + midH - qBoxY;
  ctx.fillStyle = palette.isLight ? palette.accentSoft : palette.cardBg;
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
  ctx.lineWidth = 1.6;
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
  ctx.fillText(
    wrapText(
      ctx,
      signature.trim() || 'Cinema & Stage Memories · 2026',
      innerW - 210,
      1,
    )[0] ?? '',
    innerX,
    tearY + 136,
  );

  // Tilted vintage "ADMIT ONE" rectangular rubber/foil stamp on right
  ctx.save();
  ctx.translate(innerX + innerW - 96, tearY + 96);
  ctx.rotate(-0.12);
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 2.2;
  ctx.strokeRect(-86, -34, 172, 68);
  ctx.lineWidth = 1;
  ctx.strokeRect(-80, -28, 160, 56);
  ctx.fillStyle = palette.accent;
  ctx.textAlign = 'center';
  ctx.font = `600 17px ${F_ENGRAVED}`;
  ctx.fillText('ADMIT ONE', 0, -2);
  ctx.font = `600 15px ${F_EDITORIAL}`;
  ctx.fillText(`${seat.row}排 ${seat.seat}座`, 0, 20);
  ctx.restore();

  // Bottom bar with serial + barcode
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.muted;
  ctx.font = `600 16px ${F_ENGRAVED}`;
  ctx.fillText(`NO. ${seat.serial}   ·   学术楼 117`, innerX, tearY + 196);

  drawBarcode(ctx, innerX, tearY + 216, innerW, 34, seat.serial, palette.border);
}

/* =========================================================================
   LAYOUT 3 · 活版藏书票 (Art Deco Notched Corners + Vertical Seal Cartouche + Ghost Numeral)
   ========================================================================= */
function renderBookplateLayout(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  palette: TicketPalette,
  params: RenderTicketParams,
) {
  const { playbill, production, audienceId, signature, message, seat, assets } =
    params;

  drawBasePaper(ctx, width, height, palette, assets.duskSky);

  // Art Deco notched-corner outer frame (concave ticket corners)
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

  // Fill outer corners subtly darker to emphasize notched silhouette
  ctx.save();
  ctx.fillStyle = palette.notchBg;
  ctx.beginPath();
  ctx.rect(0, 0, width, height);
  traceNotchedRect(m - 12, m - 12, width - (m - 12) * 2, height - (m - 12) * 2, r + 6);
  ctx.fill('evenodd');
  ctx.restore();

  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 2.2;
  traceNotchedRect(m, m, width - m * 2, height - m * 2, r);
  ctx.stroke();

  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 1;
  traceNotchedRect(m + 12, m + 12, width - (m + 12) * 2, height - (m + 12) * 2, r - 6);
  ctx.stroke();

  const innerX = 86;
  const innerW = width - 172;

  // Ex Libris Header Band
  ctx.textAlign = 'center';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 16px ${F_ENGRAVED}`;
  ctx.fillText('EX LIBRIS  ·  SECOND LIFE THEATRE  ·  2026', width / 2, 102);

  if (assets.troupeCalligraphy) {
    const tW = 400;
    const tH =
      (assets.troupeCalligraphy.naturalHeight / assets.troupeCalligraphy.naturalWidth) * tW;
    drawTintedSprite(
      ctx,
      assets.troupeCalligraphy,
      palette.ink,
      (width - tW) / 2,
      122,
      tW,
      tH,
      0.9,
    );
  }

  drawOrnamentalRule(ctx, innerX, innerX + innerW, 190, palette.borderFine, palette.accent);

  // Architectural Split Header: Left = Traditional Vertical Seal Cartouche ("第二人生剧场"), Right = Grand Date & Venue
  const splitY = 218;
  const splitH = 310;
  const cartoucheW = 112;

  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(innerX, splitY, cartoucheW, splitH);
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(innerX, splitY, cartoucheW, splitH);
  ctx.strokeStyle = palette.borderFine;
  ctx.lineWidth = 1;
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
      0.96,
    );
  }

  // Right Date & Theatre Masthead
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
  ctx.fillText(playbill.dateDay, mastX, splitY + 218);

  ctx.fillStyle = palette.accent;
  ctx.font = `600 18px ${F_ENGRAVED}`;
  ctx.fillText('DEC · 2026 · THU', mastX + 224, splitY + 180);
  ctx.fillStyle = palette.subInk;
  ctx.font = `600 23px ${F_SONGTI}`;
  ctx.fillText(`晚 ${playbill.timeText} 开演`, mastX + 224, splitY + 214);

  ctx.fillStyle = palette.muted;
  ctx.font = `500 20px ${F_SONGTI}`;
  ctx.fillText('上海电力大学临港校区 · 学术楼 117', mastX, splitY + 276);

  // Center Collector Spotlight with Giant Ghosted Italic Numeral
  const spotY = splitY + splitH + 28;
  const spotH = 382;

  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(innerX, spotY, innerW, spotH);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(innerX, spotY, innerW, spotH);

  // Giant ghosted numeral watermark on right
  ctx.save();
  ctx.textAlign = 'right';
  ctx.fillStyle = palette.accent;
  ctx.globalAlpha = palette.isLight ? 0.1 : 0.12;
  ctx.font = `italic 500 210px ${F_EDITORIAL}`;
  ctx.fillText(String(production.order).padStart(2, '0'), innerX + innerW - 22, spotY + 185);
  ctx.restore();

  ctx.textAlign = 'left';
  ctx.fillStyle = palette.accent;
  ctx.font = `600 15px ${F_ENGRAVED}`;
  ctx.fillText(
    `COLLECTOR SELECTION  ·  ACT ${production.order <= 6 ? 'I' : production.order === 7 ? 'INTERMISSION' : 'II'}`,
    innerX + 32,
    spotY + 44,
  );

  ctx.fillStyle = palette.ink;
  ctx.font = `700 42px ${F_SONGTI}`;
  ctx.fillText(`《${production.musicalTitle}》`, innerX + 20, spotY + 102);

  ctx.fillStyle = palette.subInk;
  ctx.font = `italic 500 26px ${F_EDITORIAL}`;
  const trLines = wrapText(ctx, production.tracksHeadline, innerW - 110, 2);
  trLines.forEach((line, i) => {
    ctx.fillText(line, innerX + 32, spotY + 144 + i * 34);
  });

  const cTop = spotY + 154 + trLines.length * 34;
  ctx.fillStyle = palette.muted;
  ctx.font = `500 19px ${F_SONGTI}`;
  const csLines = wrapText(ctx, `参演：${production.performers.join('、')}`, innerW - 64, 2);
  csLines.forEach((line, i) => {
    ctx.fillText(line, innerX + 32, cTop + i * 28);
  });

  const divY = cTop + csLines.length * 28 + 18;
  drawOrnamentalRule(ctx, innerX + 32, innerX + innerW - 32, divY, palette.borderFine, palette.accent);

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
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(m + 20, tearY);
  ctx.lineTo(width - m - 20, tearY);
  ctx.stroke();
  ctx.restore();

  // Split Two-Column Archival Stub
  const leftStubW = Math.round(innerW * 0.6);
  const splitColX = innerX + leftStubW + 18;

  // Vertical dashed divider inside lower stub
  ctx.save();
  ctx.setLineDash([4, 5]);
  ctx.strokeStyle = palette.borderFine;
  ctx.beginPath();
  ctx.moveTo(splitColX, tearY + 26);
  ctx.lineTo(splitColX, height - m - 26);
  ctx.stroke();
  ctx.restore();

  // Left Column: Audience Name + Signature + Barcode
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

  drawBarcode(ctx, innerX, height - m - 62, leftStubW - 10, 32, seat.serial, palette.border);

  // Right Column: Embossed Seal + Seat & Serial
  const rightCenter = splitColX + (innerX + innerW - splitColX) / 2;
  drawTroupeSeal(ctx, rightCenter, tearY + 96, 52, palette, -0.1);

  ctx.textAlign = 'center';
  ctx.fillStyle = palette.ink;
  ctx.font = `600 24px ${F_EDITORIAL}`;
  ctx.fillText(`${seat.row}排 ${seat.seat}座`, rightCenter, tearY + 186);

  ctx.fillStyle = palette.muted;
  ctx.font = `600 14px ${F_ENGRAVED}`;
  ctx.fillText(seat.serial, rightCenter, tearY + 216);
}

export interface RenderTicketParams {
  playbill: PlaybillData;
  production: MusicalProduction;
  audienceId: string;
  signature: string;
  message: string;
  layout: TicketLayoutId;
  paletteId: TicketPaletteId;
  seat: { row: string; seat: string; serial: string };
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
