import { useEffect, useMemo, useState } from 'react';
import { Download, Sparkles, Ticket } from 'lucide-react';
import type { MusicalProduction, PlaybillData } from '../types/playbill';
import {
  getStageArtForProduction,
  renderTheatreTicketCanvas,
  TICKET_LAYOUTS,
  TICKET_PALETTES,
  type TicketAssetPack,
  type TicketLayoutId,
  type TicketPaletteId,
} from '../utils/ticketRenderer';

interface TicketStudioProps {
  playbill: PlaybillData;
  productions: MusicalProduction[];
  selectedProductionId: string;
  onSelectProductionId: (id: string) => void;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img
          .decode()
          .catch(() => {})
          .finally(() => resolve(img));
      } else {
        resolve(img);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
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
  const [seatText, setSeatText] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [layout, setLayout] = useState<TicketLayoutId>('proscenium');
  const [paletteId, setPaletteId] = useState<TicketPaletteId>('oxblood');
  const [previewUrl, setPreviewUrl] = useState('');
  const [fontsReady, setFontsReady] = useState(false);

  const [baseAssets, setBaseAssets] = useState<
    Omit<TicketAssetPack, 'stageArtImg'>
  >({
    duskSky: null,
    titleV: null,
    titleChars: null,
    troupeCalligraphy: null,
    fourSeasonsH: null,
  });
  const [stageArtImg, setStageArtImg] = useState<HTMLImageElement | null>(null);

  const selectedProduction = useMemo(
    () =>
      productions.find((item) => item.id === selectedProductionId) ??
      productions[0],
    [productions, selectedProductionId],
  );

  // Preload self-hosted Cinzel / Cormorant Garamond fonts + PSD calligraphy sprites once
  useEffect(() => {
    let mounted = true;
    Promise.all([
      loadImage('./media/cover/cover-dusk-sky.jpg'),
      loadImage('./media/ticket/calligraphy-title-v.png'),
      loadImage('./media/ticket/calligraphy-title-chars.png'),
      loadImage('./media/ticket/calligraphy-troupe.png'),
      loadImage('./media/ticket/calligraphy-fourseasons-h.png'),
    ]).then(([duskSky, titleV, titleChars, troupeCalligraphy, fourSeasonsH]) => {
      if (!mounted) return;
      setBaseAssets({
        duskSky,
        titleV,
        titleChars,
        troupeCalligraphy,
        fourSeasonsH,
      });
    });

    if (typeof document !== 'undefined' && 'fonts' in document) {
      Promise.all([
        document.fonts.load('600 24px "Cinzel"'),
        document.fonts.load('600 48px "Cormorant Garamond"'),
        document.fonts.load('italic 500 26px "Cormorant Garamond"'),
      ])
        .catch(() => {})
        .finally(() => {
          if (mounted) setFontsReady(true);
        });
    } else {
      setFontsReady(true);
    }

    return () => {
      mounted = false;
    };
  }, []);

  // Load matching cohesive fine-art stage photograph for 35mm Cinema layout
  useEffect(() => {
    if (!selectedProduction) return;
    let active = true;
    const src = getStageArtForProduction(selectedProduction);
    void loadImage(src).then((img) => {
      if (active) setStageArtImg(img);
    });
    return () => {
      active = false;
    };
  }, [selectedProduction]);

  useEffect(() => {
    if (!selectedProduction) return;
    const dataUrl = renderTheatreTicketCanvas({
      playbill,
      production: selectedProduction,
      audienceId,
      signature,
      message: customMessage,
      seatText,
      layout,
      paletteId,
      assets: { ...baseAssets, stageArtImg },
    });
    setPreviewUrl(dataUrl);
  }, [
    playbill,
    selectedProduction,
    audienceId,
    signature,
    customMessage,
    seatText,
    layout,
    paletteId,
    baseAssets,
    stageArtImg,
    fontsReady,
  ]);

  const handleDownload = () => {
    if (!previewUrl) return;
    const link = document.createElement('a');
    link.href = previewUrl;
    link.download = `第二人生剧场纪念戏票-${layout}-${paletteId}.png`;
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
            <p className="section-header__kicker">COLLECTOR THEATRE TICKET STUDIO</p>
            <h2 id="ticket-studio-heading" className="section-header__title">
              印制你的「第二人生」复古戏票
            </h2>
            <p className="section-header__desc">
              三款截然不同的剧场版式 × 五套暮色典藏与茶染羊皮配色自由混搭；融入官方手写书法、剧场光影剧照与烫金火漆团徽，填写座位即可加盖专属席位印章。
            </p>
          </div>

          <span className="status-badge">
            <Sparkles size={13} />
            <span>15 种典藏组合 · 微信长按保存</span>
          </span>
        </header>

        <div className="ticket-grid">
          <div className="ticket-form-card">
            <div className="field">
              <span className="field__label">票面版式模板（3 款特色排版）</span>
              <div
                className="layout-cards"
                role="radiogroup"
                aria-label="票面版式模板选择"
              >
                {TICKET_LAYOUTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={layout === item.id}
                    className={`layout-card-btn ${
                      layout === item.id ? 'layout-card-btn--active' : ''
                    }`}
                    onClick={() => setLayout(item.id)}
                  >
                    <span className="layout-card-btn__name">{item.name}</span>
                    <span className="layout-card-btn__sub">{item.subtitle}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <span className="field__label">色彩与纸墨配色（5 套方案自由搭配）</span>
              <div
                className="palette-swatches"
                role="radiogroup"
                aria-label="票面主题配色选择"
              >
                {TICKET_PALETTES.map((pal) => (
                  <button
                    key={pal.id}
                    type="button"
                    role="radio"
                    aria-checked={paletteId === pal.id}
                    className={`palette-swatch-btn ${
                      paletteId === pal.id ? 'palette-swatch-btn--active' : ''
                    }`}
                    onClick={() => setPaletteId(pal.id)}
                  >
                    <span
                      className="palette-swatch-dot"
                      style={{
                        background: `linear-gradient(135deg, ${pal.swatchPrimary} 52%, ${pal.swatchAccent} 52%)`,
                      }}
                      aria-hidden="true"
                    />
                    <span>{pal.name}</span>
                  </button>
                ))}
              </div>
            </div>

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
                  placeholder="例如：临港117观众 / 音乐剧爱好者"
                />
              </label>
            </div>

            <div className="field-row-2">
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
                <span className="field__label">你的座位（选填 · 填写后加盖席位印章）</span>
                <input
                  type="text"
                  className="field__input"
                  value={seatText}
                  onChange={(e) => setSeatText(e.target.value)}
                  maxLength={18}
                  placeholder="例如：3排 12座 / 前排居中（留空不印）"
                />
              </label>
            </div>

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

            <div className="hero__cta-row" style={{ marginTop: 4 }}>
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleDownload}
              >
                <Download size={15} />
                <span>下载高清 PNG 戏票</span>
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
