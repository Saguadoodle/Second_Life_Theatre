import { useEffect, useMemo, useState } from 'react';
import { Download, RefreshCw, Sparkles, Ticket } from 'lucide-react';
import type { MusicalProduction, PlaybillData } from '../types/playbill';

type TicketFinish = 'velvet' | 'noir' | 'parchment';

interface TicketStudioProps {
  playbill: PlaybillData;
  productions: MusicalProduction[];
  selectedProductionId: string;
  onSelectProductionId: (id: string) => void;
}

const FINISH_OPTIONS: Array<{ id: TicketFinish; label: string }> = [
  { id: 'velvet', label: '丝绒绯红' },
  { id: 'noir', label: '胶片暗金' },
  { id: 'parchment', label: '象牙复古纸' },
];

function generateSeatCode(): { row: string; seat: string; serial: string } {
  const rowNum = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const seatNum = String(Math.floor(Math.random() * 26) + 1).padStart(2, '0');
  const serialNum = String(Math.floor(1000 + Math.random() * 8999));
  return { row: rowNum, seat: seatNum, serial: `SL-2612-${serialNum}` };
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const chars = Array.from(text.trim());
  const leadingForbidden = new Set(['、', '，', '。', '；', '：', '！', '？', '”', '》', ',', '.', ';', '!']);
  const lines: string[] = [];
  let current = '';

  for (const ch of chars) {
    if (ch === '\n') {
      lines.push(current);
      current = '';
      if (lines.length >= maxLines) break;
      continue;
    }
    const candidate = current + ch;
    if (ctx.measureText(candidate).width > maxWidth && current.length > 0) {
      if (leadingForbidden.has(ch)) {
        lines.push(candidate);
        current = '';
      } else {
        lines.push(current);
        current = ch;
      }
      if (lines.length >= maxLines) break;
    } else {
      current = candidate;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function renderTheatreTicket(params: {
  playbill: PlaybillData;
  production: MusicalProduction;
  audienceId: string;
  signature: string;
  message: string;
  finish: TicketFinish;
  seat: { row: string; seat: string; serial: string };
  duskSkyImg: HTMLImageElement | null;
}): string {
  const {
    playbill,
    production,
    audienceId,
    signature,
    message,
    finish,
    seat,
    duskSkyImg,
  } = params;

  const width = 840;
  const height = 1380;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const palette =
    finish === 'velvet'
      ? {
          bgTop: '#3B0A10',
          bgMid: '#6E131A',
          bgBottom: '#130507',
          ink: '#FAF3EA',
          subInk: 'rgba(250, 243, 234, 0.78)',
          muted: 'rgba(250, 243, 234, 0.56)',
          gold: '#E5C287',
          border: 'rgba(229, 194, 135, 0.55)',
          cardBg: 'rgba(13, 4, 6, 0.42)',
          notch: '#0B0406',
          filmBg: '#090708',
          sprocket: '#3E2B26',
          showFilmEdge: true,
        }
      : finish === 'noir'
        ? {
            bgTop: '#160B0D',
            bgMid: '#0D0809',
            bgBottom: '#070506',
            ink: '#F7EFE6',
            subInk: 'rgba(247, 239, 230, 0.76)',
            muted: 'rgba(247, 239, 230, 0.5)',
            gold: '#D8A35E',
            border: 'rgba(216, 163, 94, 0.52)',
            cardBg: 'rgba(122, 20, 27, 0.24)',
            notch: '#070506',
            filmBg: '#050404',
            sprocket: '#382B25',
            showFilmEdge: true,
          }
        : {
            bgTop: '#FAF4EA',
            bgMid: '#F3E9DB',
            bgBottom: '#EAE0D0',
            ink: '#241416',
            subInk: '#5E383B',
            muted: '#866664',
            gold: '#7A141B',
            border: 'rgba(122, 20, 27, 0.36)',
            cardBg: 'rgba(122, 20, 27, 0.06)',
            notch: '#E4D8C7',
            filmBg: '#E4D7C5',
            sprocket: '#B89E8B',
            showFilmEdge: false,
          };

  // Base gradient
  const grad = ctx.createLinearGradient(0, 0, width * 0.4, height);
  grad.addColorStop(0, palette.bgTop);
  grad.addColorStop(0.5, palette.bgMid);
  grad.addColorStop(1, palette.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Blend authentic PSD dusk sky texture softly onto velvet finish
  if (finish === 'velvet' && duskSkyImg && duskSkyImg.complete && duskSkyImg.naturalWidth > 0) {
    ctx.save();
    ctx.globalAlpha = 0.42;
    ctx.drawImage(duskSkyImg, 0, 0, width, height);
    ctx.restore();
  }

  // Subtle dusk spotlight glow
  const glow = ctx.createRadialGradient(
    width * 0.38,
    height * 0.24,
    30,
    width * 0.38,
    height * 0.24,
    520,
  );
  glow.addColorStop(
    0,
    finish === 'parchment'
      ? 'rgba(155, 29, 38, 0.07)'
      : 'rgba(214, 155, 90, 0.2)',
  );
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Optional 35mm cinema sprocket strip along the right edge
  const contentRight = palette.showFilmEdge ? width - 78 : width - 48;
  if (palette.showFilmEdge) {
    ctx.fillStyle = palette.filmBg;
    ctx.fillRect(width - 52, 0, 52, height);
    ctx.strokeStyle = 'rgba(229, 194, 135, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(width - 52, 0);
    ctx.lineTo(width - 52, height);
    ctx.stroke();

    ctx.fillStyle = palette.sprocket;
    for (let y = 26; y < height - 20; y += 54) {
      ctx.beginPath();
      ctx.roundRect(width - 36, y, 20, 28, 4);
      ctx.fill();
    }
  }

  // Double vintage opera house border
  const frameX = 38;
  const frameY = 38;
  const frameW = contentRight - frameX;
  const frameH = height - 76;

  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 2;
  ctx.strokeRect(frameX, frameY, frameW, frameH);
  ctx.lineWidth = 1;
  ctx.strokeRect(frameX + 10, frameY + 10, frameW - 20, frameH - 20);

  const leftPad = frameX + 42;
  const innerWidth = frameW - 84;

  // Top header metadata
  ctx.fillStyle = palette.gold;
  ctx.font = '600 18px "Baskerville", "Georgia", serif';
  ctx.fillText('SECOND LIFE THEATRE · COMMEMORATIVE STUB', leftPad, 96);

  ctx.fillStyle = palette.subInk;
  ctx.font = '500 22px "Songti SC", "STSong", serif';
  ctx.fillText(`${playbill.university} · ${playbill.troupeName}`, leftPad, 134);

  // Thin horizontal hairline
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(leftPad, 158);
  ctx.lineTo(leftPad + innerWidth, 158);
  ctx.stroke();

  // Main Show Title
  ctx.fillStyle = palette.ink;
  ctx.font = '700 60px "Kaiti SC", "STKaiti", "Songti SC", serif';
  ctx.fillText(`《${playbill.title}》`, leftPad - 12, 246);

  ctx.fillStyle = palette.gold;
  ctx.font = 'italic 21px "Baskerville", "Songti SC", serif';
  ctx.fillText(`${playbill.subtitle}  ·  SECOND LIFE THEATRE`, leftPad, 294);

  // Classic Poster Date Lockup (vertical 2026 + large 12.24 + EVENING 18:15)
  const dateY = 344;
  ctx.save();
  ctx.fillStyle = palette.gold;
  ctx.font = '600 18px "Baskerville", serif';
  const yearChars = playbill.dateYear.split('');
  yearChars.forEach((digit, idx) => {
    ctx.fillText(digit, leftPad + 4, dateY + 18 + idx * 20);
  });
  ctx.restore();

  ctx.fillStyle = palette.ink;
  ctx.font = '600 76px "Baskerville", "Georgia", serif';
  ctx.fillText(playbill.dateDay, leftPad + 30, dateY + 76);

  // Divider next to date
  ctx.strokeStyle = palette.border;
  ctx.beginPath();
  ctx.moveTo(leftPad + 236, dateY + 12);
  ctx.lineTo(leftPad + 236, dateY + 82);
  ctx.stroke();

  ctx.fillStyle = palette.subInk;
  ctx.font = '600 21px "Songti SC", "PingFang SC", serif';
  ctx.fillText(`${playbill.timeLabel}`, leftPad + 256, dateY + 38);
  ctx.font = '700 28px "Baskerville", serif';
  ctx.fillStyle = palette.ink;
  ctx.fillText(
    `${playbill.timeText} (${playbill.weekday})`,
    leftPad + 256,
    dateY + 74,
  );

  // Venue
  ctx.fillStyle = palette.muted;
  ctx.font = '500 20px "PingFang SC", "Songti SC", sans-serif';
  ctx.fillText(playbill.venue, leftPad, dateY + 124);

  // Selected Musical Highlight Box
  const boxY = 514;
  const boxH = 428;
  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(leftPad, boxY, innerWidth, boxH);
  ctx.strokeStyle = palette.border;
  ctx.strokeRect(leftPad, boxY, innerWidth, boxH);

  // Crimson accent bar on left of highlight box
  ctx.fillStyle = finish === 'parchment' ? '#7A141B' : '#C72B36';
  ctx.fillRect(leftPad, boxY, 7, boxH);

  ctx.fillStyle = palette.gold;
  ctx.font = '600 16px "Baskerville", serif';
  ctx.fillText(
    `FAVORITE MOMENT · NO.${String(production.order).padStart(2, '0')}`,
    leftPad + 28,
    boxY + 42,
  );

  ctx.fillStyle = palette.ink;
  ctx.font = '700 36px "Songti SC", "STSong", serif';
  ctx.fillText(`《${production.musicalTitle}》`, leftPad + 18, boxY + 94);

  ctx.fillStyle = palette.subInk;
  ctx.font = 'italic 22px "Baskerville", "Songti SC", serif';
  const trackLines = wrapCanvasText(
    ctx,
    production.tracksHeadline,
    innerWidth - 56,
    2,
  );
  trackLines.forEach((line, idx) => {
    ctx.fillText(line, leftPad + 28, boxY + 136 + idx * 32);
  });

  const castY = boxY + 148 + trackLines.length * 32;
  ctx.fillStyle = palette.muted;
  ctx.font = '500 19px "PingFang SC", sans-serif';
  const castLines = wrapCanvasText(
    ctx,
    `参演：${production.performers.join('、')}`,
    innerWidth - 56,
    2,
  );
  castLines.forEach((line, idx) => {
    ctx.fillText(line, leftPad + 28, castY + idx * 28);
  });

  // Divider inside box
  const quoteTop = castY + castLines.length * 28 + 24;
  ctx.strokeStyle = palette.border;
  ctx.beginPath();
  ctx.moveTo(leftPad + 28, quoteTop);
  ctx.lineTo(leftPad + innerWidth - 28, quoteTop);
  ctx.stroke();

  const rawQuote =
    message.trim() ||
    production.tracks[0]?.goldenLine ||
    '在幕布升起的两个小时里，活过另一种滚烫的人生。';
  const hasWrappingQuotes =
    /^[“"「]/.test(rawQuote) && /[”"」]$/.test(rawQuote);
  const formattedQuote = hasWrappingQuotes ? rawQuote : `“${rawQuote}”`;

  ctx.fillStyle = palette.ink;
  ctx.font = '500 24px "Kaiti SC", "Songti SC", serif';
  const quoteLines = wrapCanvasText(
    ctx,
    formattedQuote,
    innerWidth - 56,
    4,
  );
  quoteLines.forEach((line, idx) => {
    ctx.fillText(line, leftPad + 28, quoteTop + 44 + idx * 36);
  });

  // Perforated Tear Line (Double-Stub Divider)
  const tearY = 996;
  ctx.save();
  ctx.setLineDash([10, 9]);
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(frameX + 16, tearY);
  ctx.lineTo(frameX + frameW - 16, tearY);
  ctx.stroke();
  ctx.restore();

  // Semicircular side notches on the tear line
  ctx.fillStyle = palette.notch;
  ctx.beginPath();
  ctx.arc(frameX, tearY, 20, -Math.PI / 2, Math.PI / 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(frameX + frameW, tearY, 20, Math.PI / 2, (Math.PI * 3) / 2);
  ctx.fill();

  // Lower Stub: Audience Information & Seat Number
  const stubY = tearY + 56;
  ctx.fillStyle = palette.gold;
  ctx.font = '600 16px "Baskerville", serif';
  ctx.fillText('ADMIT ONE · AUDIENCE KEEPSAKE', leftPad, stubY);

  const displayId = audienceId.trim() || '特邀观演人';
  ctx.fillStyle = palette.ink;
  ctx.font = '700 34px "Songti SC", "PingFang SC", serif';
  ctx.fillText(displayId, leftPad, stubY + 54);

  if (signature.trim()) {
    ctx.fillStyle = palette.subInk;
    ctx.font = '500 21px "Kaiti SC", "Songti SC", serif';
    const sigLines = wrapCanvasText(ctx, signature.trim(), innerWidth, 1);
    ctx.fillText(sigLines[0] ?? '', leftPad, stubY + 94);
  } else {
    ctx.fillStyle = palette.muted;
    ctx.font = 'italic 19px "Baskerville", serif';
    ctx.fillText('Live Another Life Tonight · 校四季音乐剧团', leftPad, stubY + 92);
  }

  // Seat & Serial bar
  const metaY = stubY + 156;
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(leftPad, metaY - 26);
  ctx.lineTo(leftPad + innerWidth, metaY - 26);
  ctx.stroke();

  const cols = [
    { label: 'HALL / 剧场', value: '学术楼 117' },
    { label: 'SEAT / 纪念席位', value: `${seat.row}排 ${seat.seat}座` },
    { label: 'SERIAL / 编号', value: seat.serial },
  ];

  const colW = innerWidth / 3;
  cols.forEach((col, idx) => {
    const cx = leftPad + idx * colW;
    ctx.fillStyle = palette.muted;
    ctx.font = '600 14px "Menlo", monospace';
    ctx.fillText(col.label, cx, metaY + 4);
    ctx.fillStyle = palette.ink;
    ctx.font = '700 22px "Menlo", "PingFang SC", monospace';
    ctx.fillText(col.value, cx, metaY + 38);
  });

  // Vintage decorative barcode strips at very bottom
  const barY = height - 118;
  ctx.fillStyle = palette.border;
  let bx = leftPad;
  let seed = parseInt(seat.serial.slice(-4), 10) || 2026;
  while (bx < leftPad + innerWidth - 10) {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    const bw = 2 + (seed % 5);
    const gap = 3 + ((seed >> 4) % 5);
    ctx.fillRect(bx, barY, bw, 32);
    bx += bw + gap;
  }

  return canvas.toDataURL('image/png');
}

export function TicketStudio({
  playbill,
  productions,
  selectedProductionId,
  onSelectProductionId,
}: TicketStudioProps) {
  // All audience input fields start strictly empty (placeholders guide input).
  const [audienceId, setAudienceId] = useState('');
  const [signature, setSignature] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [finish, setFinish] = useState<TicketFinish>('velvet');
  const [seat, setSeat] = useState(() => generateSeatCode());
  const [previewUrl, setPreviewUrl] = useState('');
  const [duskSkyImg, setDuskSkyImg] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setDuskSkyImg(img);
    img.src = './media/cover/cover-dusk-sky.jpg';
  }, []);

  const selectedProduction = useMemo(
    () =>
      productions.find((item) => item.id === selectedProductionId) ??
      productions[0],
    [productions, selectedProductionId],
  );

  useEffect(() => {
    if (!selectedProduction) return;
    const dataUrl = renderTheatreTicket({
      playbill,
      production: selectedProduction,
      audienceId,
      signature,
      message: customMessage,
      finish,
      seat,
      duskSkyImg,
    });
    setPreviewUrl(dataUrl);
  }, [
    playbill,
    selectedProduction,
    audienceId,
    signature,
    customMessage,
    finish,
    seat,
    duskSkyImg,
  ]);

  const handleDownload = () => {
    if (!previewUrl) return;
    const link = document.createElement('a');
    link.href = previewUrl;
    link.download = `第二人生剧场纪念戏票-${seat.serial}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="ticket-studio"
      className="feature-section"
      aria-labelledby="ticket-studio-heading"
    >
      <div className="container">
        <header className="section-header">
          <div>
            <p className="section-header__kicker">VINTAGE THEATRE STUB</p>
            <h2 id="ticket-studio-heading" className="section-header__title">
              印制你的「第二人生」复古戏票
            </h2>
            <p className="section-header__desc">
              填上你的观演 ID、个人签名与留给今晚的一句话，挑选最心动的一部音乐剧目，实时生成可撕式双联电子纪念戏票。
            </p>
          </div>

          <span className="status-badge">
            <Sparkles size={13} />
            <span>本地实时生成 · 微信长按可保存</span>
          </span>
        </header>

        <div className="ticket-grid">
          <div className="ticket-form-card">
            <div className="field-row-2">
              <label className="field">
                <span className="field__label">你的观演 ID / 昵称</span>
                <input
                  type="text"
                  className="field__input"
                  value={audienceId}
                  onChange={(e) => setAudienceId(e.target.value)}
                  maxLength={24}
                  placeholder="例如：@第二人生旅人 / 你的名字"
                />
              </label>

              <label className="field">
                <span className="field__label">个人签名 / 身份标签</span>
                <input
                  type="text"
                  className="field__input"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  maxLength={32}
                  placeholder="例如：临港117第一排观众 / 音乐剧爱好者"
                />
              </label>
            </div>

            <label className="field">
              <span className="field__label">今晚最心动剧目</span>
              <select
                className="field__select"
                value={selectedProduction?.id ?? ''}
                onChange={(e) => onSelectProductionId(e.target.value)}
              >
                {productions.map((item) => (
                  <option key={item.id} value={item.id}>
                    #{String(item.order).padStart(2, '0')} 《{item.musicalTitle}》 —{' '}
                    {item.tracksHeadline}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span className="field__label">留一句话 / 票面金句</span>
              <textarea
                className="field__textarea"
                rows={3}
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                maxLength={80}
                placeholder="例如：愿今晚舞台上的光，也照亮我们的第二人生！（留空则自动印上所选剧目金句）"
              />
            </label>

            <div className="field">
              <span className="field__label">票面纸张与油墨风格</span>
              <div className="style-pills" role="radiogroup" aria-label="戏票风格选择">
                {FINISH_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={finish === opt.id}
                    className={`style-pill ${finish === opt.id ? 'style-pill--active' : ''}`}
                    onClick={() => setFinish(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="hero__cta-row" style={{ marginTop: 4 }}>
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleDownload}
              >
                <Download size={15} />
                <span>下载高清 PNG 戏票</span>
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setSeat(generateSeatCode())}
              >
                <RefreshCw size={14} />
                <span>换一个纪念席位</span>
              </button>
            </div>
          </div>

          <div className="ticket-preview-col">
            <div className="ticket-preview-frame">
              {previewUrl && (
                <img
                  src={previewUrl}
                  alt="《第二人生剧场》专属纪念戏票预览"
                  className="ticket-preview-img"
                />
              )}
            </div>
            <p className="ticket-preview-tip">
              <Ticket
                size={13}
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }}
              />
              手机微信内可直接长按上方票面图片保存至相册
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
