import { ArrowDownRight, BookOpenText, Ticket } from 'lucide-react';
import type { PlaybillData } from '../types/playbill';

interface HeroPosterProps {
  playbill: PlaybillData;
  totalProductions: number;
  totalTracks: number;
  onStartReading: () => void;
  onSelectProductionById: (productionId: string) => void;
}

export function HeroPoster({
  playbill,
  totalProductions,
  totalTracks,
  onStartReading,
  onSelectProductionById,
}: HeroPosterProps) {
  return (
    <section id="top" className="hero">
      <div className="container">
        {/* Live-rendered homage to 《第二人生剧场》 cover poster: vertical calligraphy + 35mm film reel */}
        <div className="cinema-poster" aria-label={`《${playbill.title}》展演主视觉海报`}>
          <div className="cinema-poster__left">
            <div className="cinema-poster__horizon-band" aria-hidden="true" />

            <div className="cinema-poster__vertical-stage">
              <div className="poster-v-sub">{playbill.subtitle}</div>

              <div className="poster-v-main-wrap">
                <svg
                  className="poster-v-starline"
                  viewBox="0 0 180 420"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Hand-drawn delicate star & vertical guideline from official cover poster */}
                  <path
                    d="M24 22 L30 16 L36 22 L28 28 Z M30 28 L30 142"
                    stroke="rgba(248, 241, 232, 0.72)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M126 392 L152 392 L158 378 L164 396 L154 404 L148 396"
                    stroke="rgba(230, 197, 144, 0.78)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <h1 className="poster-v-title">{playbill.verticalTitle}</h1>
              </div>

              <div className="poster-v-mark">{playbill.troupeEnglish}</div>
            </div>

            <div className="cinema-poster__meta">
              <p className="cinema-poster__troupe">
                {playbill.university} · {playbill.troupeName}
              </p>
              <p className="cinema-poster__details">
                地点：{playbill.venue}
                <br />
                时间：{playbill.dateYear}.{playbill.dateDay}（{playbill.weekday}）晚{' '}
                {playbill.timeText}
              </p>
            </div>
          </div>

          <aside className="film-reel" aria-label="展演经典剧目胶片预览">
            <div className="film-reel__sprockets" aria-hidden="true" />
            <div className="film-reel__track">
              {playbill.filmFrames.map((frame) => (
                <button
                  key={frame.productionId}
                  type="button"
                  className="film-frame-btn"
                  onClick={() => onSelectProductionById(frame.productionId)}
                  title={`点击查看${frame.title}剧情与歌词`}
                >
                  <img src={frame.src} alt={`${frame.title}剧目胶片剧照`} />
                  <span className="film-frame-btn__label">
                    <span>{frame.title}</span>
                    <span>赏析 ›</span>
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>

        {/* Classic vintage theatre date & venue marquee */}
        <div className="hero__marquee" role="region" aria-label="演出场次信息">
          <div className="marquee-date">
            <span className="marquee-date__year">{playbill.dateYear}</span>
            <span className="marquee-date__day">{playbill.dateDay}</span>
            <div className="marquee-date__time">
              <div>{playbill.timeLabel}</div>
              <div>{playbill.timeText}</div>
            </div>
          </div>

          <div className="marquee-venue">
            <strong>{playbill.venue}</strong>
            <span>
              {playbill.troupeName} · {playbill.subtitle}
            </span>
          </div>

          <div className="marquee-count">
            <div>{totalProductions} 部音乐剧目</div>
            <div>{totalTracks} 首展演唱段</div>
          </div>
        </div>

        <div className="hero__intro-grid">
          <div className="hero__intro-copy">
            {playbill.introParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

            <div className="hero__cta-row">
              <button
                type="button"
                className="btn btn--primary"
                onClick={onStartReading}
              >
                <BookOpenText size={15} />
                <span>翻开第一幕剧目歌词</span>
              </button>
              <a href="#ticket-studio" className="btn btn--ghost">
                <Ticket size={15} />
                <span>印制我的复古戏票</span>
              </a>
            </div>
          </div>

          <nav className="hero__act-index" aria-label="演出篇章导览">
            {playbill.acts.map((act) => (
              <a key={act.id} href={`#${act.id}`} className="act-step-card">
                <div>
                  <div className="act-step-card__kicker">{act.englishLabel}</div>
                  <div className="act-step-card__title">{act.title}</div>
                </div>
                <span className="act-step-card__meta">
                  {act.productions.length} 剧目{' '}
                  <ArrowDownRight
                    size={13}
                    style={{ display: 'inline', verticalAlign: '-2px' }}
                  />
                </span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
