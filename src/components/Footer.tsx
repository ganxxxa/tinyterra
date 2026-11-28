interface FooterProps {
  onNavigate: (view: 'shop' | 'journal' | 'about') => void;
  onReplayPreloader: () => void;
}

export function Footer({ onNavigate, onReplayPreloader }: FooterProps) {
  return (
    <footer className="site-footer container">
      <div className="footer-inner">
        <div>
          <span className="font-latin" style={{ fontWeight: 700, color: 'var(--ink)' }}>
            TINY TERRA
          </span>{' '}
          — استودیو تراریوم و اکوسیستم‌های شیشه‌ای · تهران
        </div>

        <div className="footer-actions">
          <button
            type="button"
            className="nav-link"
            onClick={() => onNavigate('shop')}
            style={{ fontSize: '0.82rem' }}
          >
            فروشگاه
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => onNavigate('journal')}
            style={{ fontSize: '0.82rem' }}
          >
            مجله نگهداری
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => onNavigate('about')}
            style={{ fontSize: '0.82rem' }}
          >
            درباره ما
          </button>
          <button type="button" className="replay-btn" onClick={onReplayPreloader}>
            تکرار انیمیشن ورود ↺
          </button>
        </div>
      </div>
    </footer>
  );
}
