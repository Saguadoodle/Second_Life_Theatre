import { Moon, Sun, Ticket } from 'lucide-react';
import type { PlaybillData, ThemeMode } from '../types/playbill';

interface TopBarProps {
  playbill: PlaybillData;
  activeLabel: string;
  mode: ThemeMode;
  onToggleMode: () => void;
}

export function TopBar({
  playbill,
  activeLabel,
  mode,
  onToggleMode,
}: TopBarProps) {
  return (
    <header className="top-bar">
      <div className="top-bar__inner">
        <a href="#top" className="top-bar__brand" aria-label={playbill.title}>
          <span className="brand-seal">
            <img
              src="./media/troupe-icon-oxblood.png"
              alt={playbill.troupeName}
              className="brand-seal__img"
            />
          </span>
          <span className="brand-meta">
            <span className="brand-meta__title">
              {playbill.title} · {playbill.troupeName}
            </span>
            <span className="brand-meta__sub">{activeLabel} / PLAYBILL</span>
          </span>
        </a>

        <div className="top-bar__actions">
          <button
            type="button"
            className="top-pill"
            onClick={onToggleMode}
            title={
              mode === 'theater'
                ? '当前为丝绒剧场暗场模式，点击切换复古羊皮纸模式'
                : '当前为复古羊皮纸画报模式，点击切换丝绒剧场暗场模式'
            }
          >
            {mode === 'theater' ? <Moon size={14} /> : <Sun size={14} />}
            <span>{mode === 'theater' ? '丝绒剧场' : '羊皮纸'}</span>
          </button>

          <a href="#ticket-studio" className="top-pill top-pill--accent">
            <Ticket size={14} />
            <span className="top-pill__label-hide-sm">纪念戏票</span>
          </a>
        </div>
      </div>

      <div className="top-progress" aria-hidden="true">
        <div className="top-progress__fill" />
      </div>
    </header>
  );
}
