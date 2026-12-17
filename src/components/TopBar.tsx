import { Moon, Sun, Ticket } from 'lucide-react';
import type { PlaybillData, ThemeMode } from '../types/playbill';

interface TopBarProps {
  playbill: PlaybillData;
  activeLabel: string;
  mode: ThemeMode;
  onToggleMode: () => void;
}

function TheatreCrestLogo() {
  return (
    <svg
      className="brand-seal__svg"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="crest-bg"
          x1="4"
          y1="2"
          x2="36"
          y2="38"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#961A24" />
          <stop offset="55%" stopColor="#5B0C14" />
          <stop offset="100%" stopColor="#270408" />
        </linearGradient>
        <linearGradient
          id="crest-gold"
          x1="6"
          y1="6"
          x2="34"
          y2="34"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FAEAAC" />
          <stop offset="48%" stopColor="#E2BC76" />
          <stop offset="100%" stopColor="#B98A45" />
        </linearGradient>
        <radialGradient
          id="crest-glow"
          cx="20"
          cy="21.5"
          r="13"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F7CF86" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#F7CF86" stopOpacity="0" />
        </radialGradient>
        <clipPath id="crest-inner-clip">
          <rect x="4" y="4" width="32" height="32" rx="4.8" />
        </clipPath>
      </defs>
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="7"
        fill="url(#crest-bg)"
        stroke="url(#crest-gold)"
        strokeWidth="1.25"
      />
      <g clipPath="url(#crest-inner-clip)">
        <circle cx="20" cy="21.5" r="13" fill="url(#crest-glow)" />
        <path
          d="M3 3 H20 C16 11.4 10.8 16.5 3 20.2 Z"
          fill="#260307"
          fillOpacity="0.78"
        />
        <path
          d="M37 3 H20 C24 11.4 29.2 16.5 37 20.2 Z"
          fill="#260307"
          fillOpacity="0.78"
        />
        <path
          d="M3.5 20 C11 16.4 16 11.4 20 4.8 C24 11.4 29 16.4 36.5 20"
          stroke="url(#crest-gold)"
          strokeWidth="1.05"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="17.6"
          cy="21.8"
          r="6.8"
          stroke="url(#crest-gold)"
          strokeOpacity="0.74"
          strokeWidth="0.9"
        />
        <circle
          cx="22.4"
          cy="21.8"
          r="6.8"
          stroke="url(#crest-gold)"
          strokeOpacity="0.74"
          strokeWidth="0.9"
        />
        <path
          d="M20 12.6 L21.45 20.35 L29.2 21.8 L21.45 23.25 L20 31 L18.55 23.25 L10.8 21.8 L18.55 20.35 Z"
          fill="#FFF9F1"
        />
        <path
          d="M20 15.6 L20.9 20.9 L26.2 21.8 L20.9 22.7 L20 28 L19.1 22.7 L13.8 21.8 L19.1 20.9 Z"
          fill="url(#crest-gold)"
          fillOpacity="0.52"
        />
        <path
          d="M11 32.8 H29"
          stroke="url(#crest-gold)"
          strokeOpacity="0.72"
          strokeWidth="0.85"
          strokeLinecap="round"
        />
        <circle cx="8.6" cy="32.8" r="0.75" fill="url(#crest-gold)" fillOpacity="0.75" />
        <circle cx="31.4" cy="32.8" r="0.75" fill="url(#crest-gold)" fillOpacity="0.75" />
      </g>
      <rect
        x="4"
        y="4"
        width="32"
        height="32"
        rx="4.8"
        stroke="url(#crest-gold)"
        strokeOpacity="0.42"
        strokeWidth="0.75"
      />
    </svg>
  );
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
            <TheatreCrestLogo />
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
