import { BookOpenText, ChevronRight } from 'lucide-react';
import type { ActGroup, MusicalProduction } from '../types/playbill';

interface IntermissionSectionProps {
  act: ActGroup;
  onSelectProduction: (production: MusicalProduction) => void;
}

export function IntermissionSection({
  act,
  onSelectProduction,
}: IntermissionSectionProps) {
  const solo = act.productions[0];
  if (!solo) return null;

  return (
    <section
      id={act.id}
      data-parallax-stage={act.id}
      className="intermission-section"
      aria-labelledby="intermission-heading"
    >
      <div className="container">
        <div className="intermission-stage">
          <img
            src={act.artwork.src}
            alt=""
            className="intermission-stage__bg"
            aria-hidden="true"
            loading="lazy"
          />
          <div className="intermission-stage__scrim" aria-hidden="true" />

          <div className="intermission-stage__content">
            <p className="intermission-stage__kicker">INTERMISSION · SPECIAL SOLO</p>
            <h2 id="intermission-heading" className="intermission-stage__heading">
              {act.title}
            </h2>
            <p className="intermission-stage__troupe">校四季音乐剧团展演</p>

            <div className="intermission-stage__rule" aria-hidden="true" />

            <p className="intermission-stage__song">{solo.tracksHeadline}</p>
            <p className="intermission-stage__cast">
              参演：{solo.performers.join('、')}
            </p>
            <p className="intermission-stage__note">{solo.synopsis}</p>

            <button
              type="button"
              className="playbill-chip"
              onClick={() => onSelectProduction(solo)}
              style={{ padding: '10px 20px', fontSize: 13 }}
            >
              <BookOpenText size={14} />
              <span>展开中场双语歌词</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
