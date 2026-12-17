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
        <h1 className="sr-only">
          《{playbill.title}》— {playbill.university} · {playbill.troupeName}{' '}
          {playbill.subtitle}
        </h1>

        {/* Authentic 3-layer PSD cover poster + interactive 35mm cinema film reel */}
        <div
          className="cinema-poster"
          aria-label={`《${playbill.title}》官方展演封面海报`}
        >
          <div className="cinema-poster__left">
            <img
              src="./media/cover/cover-bg.jpg"
              alt=""
              aria-hidden="true"
              className="poster-layer poster-layer--bg"
            />
            <img
              src="./media/cover/cover-meta-calligraphy.png"
              alt="音乐剧专场展演 · 上海电力大学校四季音乐剧团 · 2026.12.24 晚 18:15 学术楼117"
              className="poster-layer poster-layer--meta"
            />
            <img
              src="./media/cover/cover-title-calligraphy.png"
              alt="第二人生剧场"
              className="poster-layer poster-layer--title"
            />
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
                    <span className="film-frame-btn__hint">赏析 ›</span>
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
