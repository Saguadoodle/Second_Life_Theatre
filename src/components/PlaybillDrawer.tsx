import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Languages,
  Sparkles,
  Ticket,
  X,
} from 'lucide-react';
import type { MusicalProduction } from '../types/playbill';

interface PlaybillDrawerProps {
  production: MusicalProduction | null;
  allProductions: MusicalProduction[];
  onClose: () => void;
  onSelectProduction: (production: MusicalProduction) => void;
  onSendToTicket: (production: MusicalProduction) => void;
}

type FontSizeOption = 'sm' | 'md' | 'lg';

export function PlaybillDrawer({
  production,
  allProductions,
  onClose,
  onSelectProduction,
  onSendToTicket,
}: PlaybillDrawerProps) {
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [fontSize, setFontSize] = useState<FontSizeOption>('md');
  const [showBilingual, setShowBilingual] = useState(true);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  const currentIdx = production
    ? allProductions.findIndex((item) => item.id === production.id)
    : -1;
  const prevProduction = currentIdx > 0 ? allProductions[currentIdx - 1] : null;
  const nextProduction =
    currentIdx >= 0 && currentIdx < allProductions.length - 1
      ? allProductions[currentIdx + 1]
      : null;

  useEffect(() => {
    setActiveTrackIndex(0);
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [production?.id]);

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [activeTrackIndex]);

  useEffect(() => {
    if (!production) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.key === 'ArrowLeft' && prevProduction) {
        onSelectProduction(prevProduction);
      } else if (event.key === 'ArrowRight' && nextProduction) {
        onSelectProduction(nextProduction);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [production, prevProduction, nextProduction, onClose, onSelectProduction]);

  if (!production) return null;

  const safeIndex = Math.min(activeTrackIndex, production.tracks.length - 1);
  const activeTrack = production.tracks[safeIndex] ?? production.tracks[0];
  const isForeignTrack = activeTrack.language !== 'zh';

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-production-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="drawer-sheet">
        <header className="drawer-header">
          <div className="drawer-header__meta">
            <div className="drawer-header__badge">
              <span>NO.{String(production.order).padStart(2, '0')}</span>
              <span>·</span>
              <span>{production.languageTag}</span>
              <span>·</span>
              <span>{production.tracks.length} 唱段</span>
            </div>
            <h2 id="drawer-production-title" className="drawer-header__title">
              《{production.musicalTitle}》
              {production.originalTitle && (
                <span className="drawer-header__orig">
                  {production.originalTitle}
                </span>
              )}
            </h2>
            <p className="drawer-header__cast">
              参演：{production.performers.join('、')}
            </p>
          </div>

          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="关闭歌词抽屉"
          >
            <X size={18} />
          </button>
        </header>

        {production.tracks.length > 1 && (
          <div className="track-tabs" role="tablist" aria-label="本剧目唱段切换">
            {production.tracks.map((track, idx) => (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={idx === safeIndex}
                className={`track-tab ${idx === safeIndex ? 'track-tab--active' : ''}`}
                onClick={() => setActiveTrackIndex(idx)}
              >
                <span>{String(idx + 1).padStart(2, '0')}</span>
                <span>{track.title}</span>
              </button>
            ))}
          </div>
        )}

        <div className="drawer-toolbar">
          <div className="segmented-group" role="group" aria-label="歌词字号调节">
            {(
              [
                { key: 'sm', label: '小字' },
                { key: 'md', label: '标准' },
                { key: 'lg', label: '大字' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                className={`segmented-btn ${fontSize === opt.key ? 'segmented-btn--active' : ''}`}
                onClick={() => setFontSize(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {isForeignTrack && (
              <button
                type="button"
                className={`track-tab ${showBilingual ? 'track-tab--active' : ''}`}
                onClick={() => setShowBilingual((prev) => !prev)}
              >
                <Languages size={13} />
                <span>{showBilingual ? '双语对照' : '仅看原文'}</span>
              </button>
            )}

            <button
              type="button"
              className="track-tab"
              onClick={() => onSendToTicket(production)}
            >
              <Ticket size={13} />
              <span>印上戏票</span>
            </button>
          </div>
        </div>

        <div ref={scrollBodyRef} className="drawer-scroll">
          <div className="synopsis-card">
            <h3 className="synopsis-card__title">剧情简介 · SYNOPSIS</h3>
            <p className="synopsis-card__text">{production.synopsis}</p>
            <p className="synopsis-card__credits">词曲 / 出处：{activeTrack.creators}</p>
          </div>

          <div className="track-heading-bar">
            <h3 className="track-heading-bar__name">{activeTrack.title}</h3>
            {activeTrack.subtitleZh && (
              <span className="track-heading-bar__zh">{activeTrack.subtitleZh}</span>
            )}
          </div>

          {activeTrack.isCuratedExcerpt && activeTrack.sceneGuide && (
            <div className="scene-guide-box">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontWeight: 700,
                  color: 'var(--text-accent)',
                  marginBottom: 4,
                  fontSize: 12,
                }}
              >
                <Sparkles size={13} />
                <span>舞台版版权提示 · 剧情导赏与核心唱词摘录</span>
              </div>
              {activeTrack.sceneGuide}
            </div>
          )}

          <div className="lyrics-body" data-size={fontSize}>
            {activeTrack.stanzas.map((stanza, sIdx) => (
              <div key={sIdx} className="lyrics-stanza">
                {stanza.map((line, lIdx) => (
                  <div key={lIdx} className="lyrics-pair">
                    {line.speaker && (
                      <span className="lyrics-speaker">{line.speaker}</span>
                    )}
                    <span>{line.text}</span>
                    {showBilingual && line.zh && (
                      <span className="lyrics-zh">{line.zh}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <footer className="drawer-footer">
          <button
            type="button"
            className="drawer-nav-btn"
            disabled={!prevProduction}
            onClick={() => prevProduction && onSelectProduction(prevProduction)}
          >
            <ChevronLeft size={15} />
            <span className="drawer-nav-btn__label">
              {prevProduction ? `上一部：《${prevProduction.musicalTitle}》` : '已是首部剧目'}
            </span>
          </button>

          <button
            type="button"
            className="drawer-nav-btn"
            disabled={!nextProduction}
            onClick={() => nextProduction && onSelectProduction(nextProduction)}
          >
            <span className="drawer-nav-btn__label">
              {nextProduction ? `下一部：《${nextProduction.musicalTitle}》` : '已是压轴剧目'}
            </span>
            <ChevronRight size={15} />
          </button>
        </footer>
      </div>
    </div>
  );
}
