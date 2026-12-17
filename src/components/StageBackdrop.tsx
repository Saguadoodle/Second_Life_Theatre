import type { ActGroup } from '../types/playbill';

interface StageBackdropProps {
  mood: ActGroup['mood'];
}

/**
 * Scroll-reactive velvet theatre dusk glow + 35mm film sprocket scroll rail.
 */
export function StageBackdrop({ mood }: StageBackdropProps) {
  return (
    <div className="stage-bg" data-mood={mood} aria-hidden="true">
      <div className="stage-bg__dusk stage-bg__dusk--primary" />
      <div className="stage-bg__dusk stage-bg__dusk--secondary" />
      <div className="stage-bg__sprockets" />

      <svg
        className="stage-bg__horizon"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <g
          style={{
            transform: 'translate3d(0, calc(var(--scroll-y) * -0.04), 0)',
          }}
        >
          <path
            d="M0 190 Q 360 140, 720 190 T 1440 175"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M0 710 Q 420 670, 820 725 T 1440 695"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            opacity="0.7"
          />
        </g>
      </svg>
    </div>
  );
}
