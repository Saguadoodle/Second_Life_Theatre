import { useEffect, useRef, useState } from 'react';
import { ListMusic, Sparkles, Ticket } from 'lucide-react';
import type { ActGroup, MusicalProduction } from '../types/playbill';

interface FloatingNavBarProps {
  acts: ActGroup[];
  activeSectionId: string;
  onSelectProduction: (production: MusicalProduction) => void;
}

export function FloatingNavBar({
  acts,
  activeSectionId,
  onSelectProduction,
}: FloatingNavBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        popoverRef.current?.contains(target) ||
        triggerRef.current?.contains(target)
      ) {
        return;
      }
      setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      {menuOpen && (
        <div
          ref={popoverRef}
          className="quick-index-popover"
          role="dialog"
          aria-label="剧目快速直达目录"
        >
          {acts.map((act) => (
            <div key={act.id}>
              <div className="quick-index__act-title">
                {act.title} · {act.englishLabel}
              </div>
              {act.productions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="quick-index__item"
                  onClick={() => {
                    setMenuOpen(false);
                    onSelectProduction(item);
                  }}
                >
                  <span>
                    <strong style={{ color: 'var(--text-accent)', marginRight: 8 }}>
                      {String(item.order).padStart(2, '0')}
                    </strong>
                    《{item.musicalTitle}》
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    {item.tracks.length} 首
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      )}

      <nav className="floating-nav-wrap" aria-label="场刊快速导航">
        <div className="floating-nav">
          <button
            ref={triggerRef}
            type="button"
            className={`floating-nav__btn ${menuOpen ? 'floating-nav__btn--active' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
          >
            <ListMusic size={15} />
            <span>目录</span>
          </button>

          {acts.map((act) => (
            <a
              key={act.id}
              href={`#${act.id}`}
              className={`floating-nav__btn ${
                activeSectionId === act.id ? 'floating-nav__btn--active' : ''
              }`}
              onClick={() => setMenuOpen(false)}
            >
              <span>{act.shortNav}</span>
            </a>
          ))}

          <a
            href="#ticket-studio"
            className={`floating-nav__btn ${
              activeSectionId === 'ticket-studio' ? 'floating-nav__btn--active' : ''
            }`}
            aria-label="纪念戏票"
            title="纪念戏票"
            onClick={() => setMenuOpen(false)}
          >
            <Ticket size={15} />
            <span className="top-pill__label-hide-sm">戏票</span>
          </a>

          <a
            href="#wishlist"
            className={`floating-nav__btn ${
              activeSectionId === 'wishlist' ? 'floating-nav__btn--active' : ''
            }`}
            aria-label="返场心愿单"
            title="返场心愿单"
            onClick={() => setMenuOpen(false)}
          >
            <Sparkles size={15} />
            <span className="top-pill__label-hide-sm">心愿</span>
          </a>
        </div>
      </nav>
    </>
  );
}
