import type { PlaybillData } from '../types/playbill';

interface CurtainFooterProps {
  playbill: PlaybillData;
}

export function CurtainFooter({ playbill }: CurtainFooterProps) {
  return (
    <footer className="curtain-footer">
      <div className="container">
        <div className="triptych" aria-label="剧场光影三联画">
          {playbill.triptychMedia.map((photo, idx) => (
            <figure key={idx} className="triptych__item" style={{ margin: 0 }}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </figure>
          ))}
        </div>

        <div className="curtain-footer__box">
          <p className="curtain-footer__quote">“{playbill.closingQuote}”</p>

          <div className="curtain-footer__date">
            <span
              style={{
                writingMode: 'vertical-rl',
                fontFamily: 'var(--font-editorial-serif)',
                fontSize: 12,
                letterSpacing: '0.16em',
                color: '#e5c287',
              }}
            >
              {playbill.dateYear}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-editorial-serif)',
                fontSize: 34,
                lineHeight: 1,
                color: '#fff9f2',
              }}
            >
              {playbill.dateDay}
            </span>
            <div
              style={{
                textAlign: 'left',
                fontSize: 12,
                lineHeight: 1.45,
                color: 'rgba(246, 237, 228, 0.82)',
                paddingLeft: 10,
                borderLeft: '1px solid rgba(230, 197, 144, 0.3)',
              }}
            >
              <div>
                {playbill.timeLabel} · {playbill.timeText}
              </div>
              <div>{playbill.venue}</div>
            </div>
          </div>

          <div className="wechat-qr-box">
            <div className="wechat-qr-box__frame">
              <img
                src="./media/wechat-qr-crimson.png"
                alt="校四季音乐剧团微信公众号二维码"
                loading="lazy"
              />
            </div>
            <p className="wechat-qr-box__label">
              长按识别或扫码关注「{playbill.troupeName}」公众号
            </p>
          </div>

          <p className="curtain-footer__disclaimer">{playbill.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
