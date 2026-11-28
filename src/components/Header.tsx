import { useEffect, useRef } from 'react';
import { toPersianDigits } from '../utils/format';

export type PageView = 'shop' | 'pdp' | 'journal' | 'about';

interface HeaderProps {
  currentView: PageView;
  cartCount: number;
  cartOpen: boolean;
  searchOpen: boolean;
  searchQuery: string;
  onNavigate: (view: 'shop' | 'journal' | 'about') => void;
  onToggleSearch: () => void;
  onSearchChange: (value: string) => void;
  onOpenCart: () => void;
}

export function Header({
  currentView,
  cartCount,
  cartOpen,
  searchOpen,
  searchQuery,
  onNavigate,
  onToggleSearch,
  onSearchChange,
  onOpenCart,
}: HeaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 140);
      return () => window.clearTimeout(id);
    }
  }, [searchOpen]);

  return (
    <header className="site-header container">
      <div className="masthead-wrap" data-reveal="masthead">
        <button
          type="button"
          className="masthead-btn"
          dir="ltr"
          onClick={() => onNavigate('shop')}
          aria-label="بازگشت به صفحه اصلی فروشگاه تینی‌ترا"
        >
          <svg
            className="masthead-svg"
            viewBox="0 0 1200 132"
            role="img"
            aria-label="TINY TERRA"
          >
            <text
              x="600"
              y="108"
              textAnchor="middle"
              fontSize="132"
              direction="ltr"
              textLength="1192"
              lengthAdjust="spacingAndGlyphs"
            >
              TINY TERRA
            </text>
          </svg>
        </button>
      </div>

      <nav className="nav-row" aria-label="منوی اصلی">
        <div className="nav-group" data-reveal="nav-item">
          <button
            type="button"
            className={`nav-link ${searchOpen ? 'is-active' : ''}`}
            onClick={onToggleSearch}
            aria-expanded={searchOpen}
            aria-controls="inline-search-drawer"
          >
            جستجو
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => onNavigate('shop')}
            aria-current={currentView === 'shop' || currentView === 'pdp' ? 'page' : undefined}
          >
            فروشگاه
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => onNavigate('journal')}
            aria-current={currentView === 'journal' ? 'page' : undefined}
          >
            مجله و نگهداری
          </button>
        </div>

        <div className="nav-group" data-reveal="nav-item">
          <button
            type="button"
            className="nav-link"
            onClick={() => onNavigate('about')}
            aria-current={currentView === 'about' ? 'page' : undefined}
          >
            درباره ما
          </button>
          <button
            id="cart-drawer-open"
            type="button"
            className="nav-link"
            onClick={onOpenCart}
            aria-expanded={cartOpen}
            aria-controls="cart-drawer"
          >
            سبد خرید ({toPersianDigits(cartCount)})
          </button>
        </div>
      </nav>

      <div
        id="inline-search-drawer"
        className={`search-drawer ${searchOpen ? 'is-open' : ''}`}
        aria-hidden={!searchOpen}
      >
        <div className="search-drawer-inner">
          <div className="search-bar">
            <input
              ref={inputRef}
              type="search"
              className="search-input"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  onSearchChange('');
                  onToggleSearch();
                }
              }}
              placeholder="جستجو در نام تراریوم، گیاه یا کد اثر (مثلاً خزه، ساکولنت، SYLVA-01)..."
              tabIndex={searchOpen ? 0 : -1}
              aria-label="جستجو در تراریوم‌ها"
            />
            {searchQuery ? (
              <button
                type="button"
                className="search-clear"
                onClick={() => onSearchChange('')}
                tabIndex={searchOpen ? 0 : -1}
              >
                پاک کردن ×
              </button>
            ) : (
              <button
                type="button"
                className="search-clear"
                onClick={onToggleSearch}
                tabIndex={searchOpen ? 0 : -1}
              >
                بستن ×
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="header-rule" data-reveal="rule" />
    </header>
  );
}
