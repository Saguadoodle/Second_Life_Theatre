import { BookOpenText, ChevronRight } from 'lucide-react';
import type { ActGroup, MusicalProduction } from '../types/playbill';

interface ActPlaybillSectionProps {
  act: ActGroup;
  reverse?: boolean;
  onSelectProduction: (production: MusicalProduction) => void;
}

export function ActPlaybillSection({
  act,
  reverse = false,
  onSelectProduction,
}: ActPlaybillSectionProps) {
  const totalTracksInAct = act.productions.reduce(
    (sum, item) => sum + item.tracks.length,
    0,
  );

  return (
    <section
      id={act.id}
      data-parallax-stage={act.id}
      className={`act-section ${reverse ? 'act-section--reverse' : ''}`}
      aria-labelledby={`${act.id}-heading`}
    >
      <div className="act-section__ghost" aria-hidden="true">
        {act.roman}
      </div>

      <div className="container">
        <header className="act-poster-head">
          <h2 id={`${act.id}-heading`} className="act-poster-head__title">
            {act.title}
          </h2>
          <p className="act-poster-head__sub">校四季音乐剧团展演</p>
          <div className="act-poster-head__rule" aria-hidden="true" />
        </header>

        <div className="act-grid">
          <div className="act-art-col">
            <figure className="stage-frame">
              <div className="stage-frame__viewport">
                <img
                  src={act.artwork.src}
                  alt={act.artwork.alt}
                  className="stage-frame__img"
                  loading={reverse ? 'lazy' : 'eager'}
                />
              </div>
              <figcaption className="stage-frame__caption">
                <span>{act.artwork.caption}</span>
                <span>
                  {act.productions.length} SHOWS · {totalTracksInAct} NUMBERS
                </span>
              </figcaption>
            </figure>

            <p className="act-tagline">{act.tagline}</p>
          </div>

          <div className="act-card-col">
            <div className="velvet-playbill">
              <div className="velvet-playbill__meta">
                <span>{act.englishLabel}</span>
                <span>/ Four Seasons /</span>
              </div>

              <ol className="playbill-list">
                {act.productions.map((item) => (
                  <li key={item.id} className="playbill-item">
                    <button
                      type="button"
                      className="playbill-item__btn"
                      onClick={() => onSelectProduction(item)}
                    >
                      <span className="playbill-item__num">{item.actNumber}</span>

                      <span className="playbill-item__body">
                        <div className="playbill-item__tracks">
                          {item.tracksHeadline}
                        </div>

                        <div className="playbill-item__musical-row">
                          <span className="playbill-item__musical">
                            《{item.musicalTitle}》
                          </span>
                          <span className="playbill-item__lang-tag">
                            {item.languageTag}
                          </span>
                        </div>

                        <div className="playbill-item__cast">
                          参演：{item.performers.join('、')}
                        </div>

                        <p className="playbill-item__synopsis">{item.synopsis}</p>
                      </span>

                      <span className="playbill-item__action">
                        <span className="playbill-chip">
                          <BookOpenText size={13} />
                          <span>剧情与歌词</span>
                          <ChevronRight size={13} />
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
