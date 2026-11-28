import { useEffect, useRef, useState } from 'react';

interface TitleFontOption {
  id: string;
  labelFa: string;
  descFa: string;
  family: string;
}

interface BodyFontOption {
  id: string;
  labelFa: string;
  descFa: string;
  family: string;
}

interface LatinFontOption {
  id: string;
  label: string;
  family: string;
}

interface PaletteOption {
  id: string;
  labelFa: string;
  descFa: string;
  vars: {
    bg: string;
    surface: string;
    ink: string;
    inkMuted: string;
    inkSoft: string;
    pillBg: string;
    pillHover: string;
    accent: string;
    accentInk: string;
    accentHover: string;
    badgeBg: string;
    badgeInk: string;
    borderHairline: string;
    borderInput: string;
    curtainBg: string;
    curtainInk: string;
    curtainMuted: string;
    curtainTrack: string;
  };
}

const TITLE_FONTS: TitleFontOption[] = [
  {
    id: 'alexandria',
    labelFa: 'الکساندریا',
    descFa: 'هندسی، مدرن و گالری‌مانند',
    family: "'Alexandria', 'Estedad', system-ui, sans-serif",
  },
  {
    id: 'elmessiri',
    labelFa: 'المسیری',
    descFa: 'نیمه‌سریف، هنری و مجسمه‌وار',
    family: "'El Messiri', 'Estedad', system-ui, sans-serif",
  },
  {
    id: 'notokufi',
    labelFa: 'نوتو کوفی',
    descFa: 'مینیمال سوئیسی و معماری',
    family: "'Noto Kufi Arabic', 'Estedad', system-ui, sans-serif",
  },
  {
    id: 'parastoo',
    labelFa: 'پرستو',
    descFa: 'ادیتوریال و مجله‌ای',
    family: "'Parastoo Variable', 'Estedad', Georgia, serif",
  },
  {
    id: 'shabnam',
    labelFa: 'شبنم',
    descFa: 'بولد، خوش‌فرم و گرم',
    family: "'Shabnam', 'Estedad', system-ui, sans-serif",
  },
  {
    id: 'sahel',
    labelFa: 'ساحل',
    descFa: 'مدرن و استودیویی',
    family: "'Sahel', 'Estedad', system-ui, sans-serif",
  },
  {
    id: 'estedad',
    labelFa: 'استعداد',
    descFa: 'یکپارچه و مینیمال خالص',
    family: "'Estedad', system-ui, sans-serif",
  },
];

const BODY_FONTS: BodyFontOption[] = [
  {
    id: 'estedad',
    labelFa: 'استعداد',
    descFa: 'مدرن و خوانا · پیشنهاد اول',
    family: "'Estedad', system-ui, -apple-system, sans-serif",
  },
  {
    id: 'plex',
    labelFa: 'آی‌بی‌ام پلکس',
    descFa: 'دقیق، فنی و معماری',
    family: "'IBM Plex Sans Arabic', system-ui, -apple-system, sans-serif",
  },
  {
    id: 'readex',
    labelFa: 'ریدکس پرو',
    descFa: 'نرم، متعادل و امروزی',
    family: "'Readex Pro', system-ui, -apple-system, sans-serif",
  },
  {
    id: 'rubik',
    labelFa: 'روبیک',
    descFa: 'گرد، صمیمی و تمیز',
    family: "'Rubik', system-ui, -apple-system, sans-serif",
  },
  {
    id: 'shabnam',
    labelFa: 'شبنم',
    descFa: 'فروشگاهی و کلاسیک ایرانی',
    family: "'Shabnam', system-ui, -apple-system, sans-serif",
  },
  {
    id: 'vazir',
    labelFa: 'وزیرمتن',
    descFa: 'حالت استاندارد پایه',
    family: "'Vazirmatn', system-ui, -apple-system, sans-serif",
  },
];

const LATIN_FONTS: LatinFontOption[] = [
  { id: 'syne', label: 'Syne', family: "'Syne', system-ui, sans-serif" },
  { id: 'montserrat', label: 'Montserrat', family: "'Montserrat', system-ui, sans-serif" },
  { id: 'space', label: 'Space Grotesk', family: "'Space Grotesk', system-ui, sans-serif" },
  { id: 'bodoni', label: 'Bodoni Moda', family: "'Bodoni Moda', Georgia, serif" },
];

const PALETTES: PaletteOption[] = [
  {
    id: 'bohemy-pure',
    labelFa: 'بوهمی کلاسیک',
    descFa: 'سفید خالص و ذغالی · مونوکروم گالری',
    vars: {
      bg: '#ffffff',
      surface: '#ffffff',
      ink: '#0a0a0a',
      inkMuted: '#525252',
      inkSoft: '#787878',
      pillBg: '#efefef',
      pillHover: '#e4e4e4',
      accent: '#0a0a0a',
      accentInk: '#ffffff',
      accentHover: '#262626',
      badgeBg: 'rgba(255, 255, 255, 0.92)',
      badgeInk: '#0a0a0a',
      borderHairline: 'rgba(10, 10, 10, 0.12)',
      borderInput: 'rgba(10, 10, 10, 0.22)',
      curtainBg: '#0a0a0a',
      curtainInk: '#ffffff',
      curtainMuted: 'rgba(255, 255, 255, 0.68)',
      curtainTrack: 'rgba(255, 255, 255, 0.18)',
    },
  },
  {
    id: 'stone-moss',
    labelFa: 'سنگ آهک و خزه',
    descFa: 'سنگ گرم و سبز جنگلی · لوکس و ارگانیک',
    vars: {
      bg: '#f5f2eb',
      surface: '#faf8f3',
      ink: '#1a1e1b',
      inkMuted: '#545b55',
      inkSoft: '#777e78',
      pillBg: '#e8e3d8',
      pillHover: '#dcd6c8',
      accent: '#23412f',
      accentInk: '#f7f5ef',
      accentHover: '#193022',
      badgeBg: 'rgba(250, 248, 243, 0.92)',
      badgeInk: '#1a1e1b',
      borderHairline: 'rgba(26, 30, 27, 0.14)',
      borderInput: 'rgba(26, 30, 27, 0.24)',
      curtainBg: '#1b2820',
      curtainInk: '#f5f2eb',
      curtainMuted: 'rgba(245, 242, 235, 0.68)',
      curtainTrack: 'rgba(245, 242, 235, 0.2)',
    },
  },
  {
    id: 'clay-terracotta',
    labelFa: 'خاک و تراکوتا',
    descFa: 'کرم کاغذی و سفال · دست‌ساز و صمیمی',
    vars: {
      bg: '#f8f4ee',
      surface: '#fcfaf6',
      ink: '#221d1a',
      inkMuted: '#635852',
      inkSoft: '#877a72',
      pillBg: '#ece4da',
      pillHover: '#e1d6c9',
      accent: '#9c523b',
      accentInk: '#fcfaf6',
      accentHover: '#7f402d',
      badgeBg: 'rgba(252, 250, 246, 0.92)',
      badgeInk: '#221d1a',
      borderHairline: 'rgba(34, 29, 26, 0.14)',
      borderInput: 'rgba(34, 29, 26, 0.24)',
      curtainBg: '#231b17',
      curtainInk: '#f8f4ee',
      curtainMuted: 'rgba(248, 244, 238, 0.68)',
      curtainTrack: 'rgba(248, 244, 238, 0.2)',
    },
  },
  {
    id: 'soft-sage',
    labelFa: 'مه سبز بوتانیکال',
    descFa: 'مریم‌گلی روشن و سبز عمیق · تازه و آرام',
    vars: {
      bg: '#f2f5f2',
      surface: '#f8faf8',
      ink: '#162019',
      inkMuted: '#4c5a50',
      inkSoft: '#6d7c71',
      pillBg: '#e2e9e2',
      pillHover: '#d4dfd5',
      accent: '#2c4a36',
      accentInk: '#f6f9f6',
      accentHover: '#1f3627',
      badgeBg: 'rgba(248, 250, 248, 0.92)',
      badgeInk: '#162019',
      borderHairline: 'rgba(22, 32, 25, 0.13)',
      borderInput: 'rgba(22, 32, 25, 0.24)',
      curtainBg: '#162019',
      curtainInk: '#f2f5f2',
      curtainMuted: 'rgba(242, 245, 242, 0.68)',
      curtainTrack: 'rgba(242, 245, 242, 0.2)',
    },
  },
  {
    id: 'obsidian-gallery',
    labelFa: 'گالری شب (تیره)',
    descFa: 'بازالت تیره و خزه روشن · بیوفیلیک Awwwards',
    vars: {
      bg: '#111412',
      surface: '#191d1a',
      ink: '#f2f0e8',
      inkMuted: '#b2b6ae',
      inkSoft: '#888d84',
      pillBg: '#242925',
      pillHover: '#303731',
      accent: '#8cb87e',
      accentInk: '#0e130f',
      accentHover: '#9ec891',
      badgeBg: 'rgba(22, 26, 23, 0.9)',
      badgeInk: '#f2f0e8',
      borderHairline: 'rgba(242, 240, 232, 0.14)',
      borderInput: 'rgba(242, 240, 232, 0.25)',
      curtainBg: '#090b09',
      curtainInk: '#f2f0e8',
      curtainMuted: 'rgba(242, 240, 232, 0.65)',
      curtainTrack: 'rgba(242, 240, 232, 0.18)',
    },
  },
  {
    id: 'concrete-slate',
    labelFa: 'بتن و زغال',
    descFa: 'خاکستری سیمانی · صنعتی و معماری',
    vars: {
      bg: '#ecece9',
      surface: '#f5f5f3',
      ink: '#141414',
      inkMuted: '#555552',
      inkSoft: '#7a7a76',
      pillBg: '#deded9',
      pillHover: '#d2d2cc',
      accent: '#141414',
      accentInk: '#f5f5f3',
      accentHover: '#2b2b2b',
      badgeBg: 'rgba(245, 245, 243, 0.92)',
      badgeInk: '#141414',
      borderHairline: 'rgba(20, 20, 20, 0.14)',
      borderInput: 'rgba(20, 20, 20, 0.24)',
      curtainBg: '#141414',
      curtainInk: '#ecece9',
      curtainMuted: 'rgba(236, 236, 233, 0.68)',
      curtainTrack: 'rgba(236, 236, 233, 0.2)',
    },
  },
];

type TesterTab = 'title' | 'body' | 'palette';

interface SavedTesterState {
  titleFontId: string;
  bodyFontId: string;
  latinFontId: string;
  paletteId: string;
}

const DEFAULT_STATE: SavedTesterState = {
  titleFontId: 'alexandria',
  bodyFontId: 'estedad',
  latinFontId: 'syne',
  paletteId: 'bohemy-pure',
};

const STORAGE_KEY = 'tinyterra-design-tester-v1';

function readInitialState(): SavedTesterState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<SavedTesterState>;
    return {
      titleFontId: TITLE_FONTS.some((f) => f.id === parsed.titleFontId)
        ? (parsed.titleFontId as string)
        : DEFAULT_STATE.titleFontId,
      bodyFontId: BODY_FONTS.some((f) => f.id === parsed.bodyFontId)
        ? (parsed.bodyFontId as string)
        : DEFAULT_STATE.bodyFontId,
      latinFontId: LATIN_FONTS.some((f) => f.id === parsed.latinFontId)
        ? (parsed.latinFontId as string)
        : DEFAULT_STATE.latinFontId,
      paletteId: PALETTES.some((p) => p.id === parsed.paletteId)
        ? (parsed.paletteId as string)
        : DEFAULT_STATE.paletteId,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function FontSwitcher() {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TesterTab>('title');
  const [state, setState] = useState<SavedTesterState>(readInitialState);

  const wrapRef = useRef<HTMLDivElement>(null);

  const activeTitle = TITLE_FONTS.find((f) => f.id === state.titleFontId) ?? TITLE_FONTS[0];
  const activeBody = BODY_FONTS.find((f) => f.id === state.bodyFontId) ?? BODY_FONTS[0];
  const activeLatin = LATIN_FONTS.find((f) => f.id === state.latinFontId) ?? LATIN_FONTS[0];
  const activePalette = PALETTES.find((p) => p.id === state.paletteId) ?? PALETTES[0];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--font-fa-display', activeTitle.family);
    root.style.setProperty('--font-fa', activeBody.family);
    root.style.setProperty('--font-latin', activeLatin.family);

    const v = activePalette.vars;
    root.style.setProperty('--bg', v.bg);
    root.style.setProperty('--surface', v.surface);
    root.style.setProperty('--ink', v.ink);
    root.style.setProperty('--ink-muted', v.inkMuted);
    root.style.setProperty('--ink-soft', v.inkSoft);
    root.style.setProperty('--pill-bg', v.pillBg);
    root.style.setProperty('--pill-hover', v.pillHover);
    root.style.setProperty('--accent', v.accent);
    root.style.setProperty('--accent-ink', v.accentInk);
    root.style.setProperty('--accent-hover', v.accentHover);
    root.style.setProperty('--badge-bg', v.badgeBg);
    root.style.setProperty('--badge-ink', v.badgeInk);
    root.style.setProperty('--border-hairline', v.borderHairline);
    root.style.setProperty('--border-input', v.borderInput);
    root.style.setProperty('--curtain-bg', v.curtainBg);
    root.style.setProperty('--curtain-ink', v.curtainInk);
    root.style.setProperty('--curtain-muted', v.curtainMuted);
    root.style.setProperty('--curtain-track', v.curtainTrack);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [activeTitle, activeBody, activeLatin, activePalette, state]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="font-switcher" aria-label="تست فونت و پالت رنگ">
      {open && (
        <div
          id="font-switcher-popover"
          className="font-switcher-popover"
          role="dialog"
          aria-label="تنظیمات نمایشی فونت و رنگ"
        >
          <div className="font-switcher-head">
            <span>تست استایل (موقت)</span>
            <div className="font-switcher-head-actions">
              <button
                type="button"
                className="tester-reset-btn"
                onClick={() => setState(DEFAULT_STATE)}
              >
                بازنشانی
              </button>
              <button
                type="button"
                className="font-switcher-close"
                onClick={() => setOpen(false)}
                aria-label="بستن پنل تست"
              >
                ×
              </button>
            </div>
          </div>

          <div className="tester-tabs" role="tablist" aria-label="بخش‌های تست">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'title'}
              className={`tester-tab ${activeTab === 'title' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('title')}
            >
              فونت تیتر
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'body'}
              className={`tester-tab ${activeTab === 'body' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('body')}
            >
              فونت متن
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'palette'}
              className={`tester-tab ${activeTab === 'palette' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('palette')}
            >
              پالت رنگ
            </button>
          </div>

          {activeTab === 'title' && (
            <div>
              <div className="font-switcher-list" role="listbox" aria-label="فونت تیترها">
                {TITLE_FONTS.map((font) => {
                  const selected = font.id === state.titleFontId;
                  return (
                    <button
                      key={font.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      className={`font-switcher-option ${selected ? 'is-active' : ''}`}
                      onClick={() => setState((s) => ({ ...s, titleFontId: font.id }))}
                    >
                      <div className="font-switcher-option-top">
                        <span
                          className="font-switcher-option-fa"
                          style={{ fontFamily: font.family }}
                        >
                          {font.labelFa}
                        </span>
                        <span
                          className="font-switcher-option-en"
                          style={{ fontFamily: font.family }}
                        >
                          تراریوم‌ها
                        </span>
                      </div>
                      <span className="font-switcher-option-desc">{font.descFa}</span>
                    </button>
                  );
                })}
              </div>

              <div className="tester-subhead">
                <span className="tester-subhead-label">فونت لوگوی لاتین (TINY TERRA):</span>
                <div className="tester-latin-row" role="group" aria-label="فونت لوگوی لاتین">
                  {LATIN_FONTS.map((latin) => {
                    const selected = latin.id === state.latinFontId;
                    return (
                      <button
                        key={latin.id}
                        type="button"
                        className={`tester-latin-pill ${selected ? 'is-active' : ''}`}
                        style={{ fontFamily: latin.family }}
                        onClick={() => setState((s) => ({ ...s, latinFontId: latin.id }))}
                      >
                        {latin.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'body' && (
            <div className="font-switcher-list" role="listbox" aria-label="فونت متن و قیمت">
              {BODY_FONTS.map((font) => {
                const selected = font.id === state.bodyFontId;
                return (
                  <button
                    key={font.id}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    className={`font-switcher-option ${selected ? 'is-active' : ''}`}
                    onClick={() => setState((s) => ({ ...s, bodyFontId: font.id }))}
                  >
                    <div className="font-switcher-option-top">
                      <span
                        className="font-switcher-option-fa"
                        style={{ fontFamily: font.family }}
                      >
                        {font.labelFa}
                      </span>
                      <span
                        className="font-switcher-option-en"
                        style={{ fontFamily: font.family }}
                      >
                        ۲,۴۵۰,۰۰۰ تومان
                      </span>
                    </div>
                    <span className="font-switcher-option-desc">{font.descFa}</span>
                  </button>
                );
              })}
            </div>
          )}

          {activeTab === 'palette' && (
            <div className="font-switcher-list" role="listbox" aria-label="پالت‌های رنگی">
              {PALETTES.map((palette) => {
                const selected = palette.id === state.paletteId;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    className={`font-switcher-option ${selected ? 'is-active' : ''}`}
                    onClick={() => setState((s) => ({ ...s, paletteId: palette.id }))}
                  >
                    <div className="font-switcher-option-top">
                      <span className="font-switcher-option-fa">{palette.labelFa}</span>
                      <span className="palette-swatches" aria-hidden="true">
                        <span
                          className="palette-dot"
                          style={{ backgroundColor: palette.vars.bg }}
                        />
                        <span
                          className="palette-dot"
                          style={{ backgroundColor: palette.vars.pillBg }}
                        />
                        <span
                          className="palette-dot"
                          style={{ backgroundColor: palette.vars.accent }}
                        />
                      </span>
                    </div>
                    <span className="font-switcher-option-desc">{palette.descFa}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        className="font-switcher-trigger"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="font-switcher-popover"
      >
        <span className="font-switcher-badge font-latin">Aa</span>
        <span>
          {activeTitle.labelFa} / {activeBody.labelFa}
        </span>
        <span
          className="trigger-palette-dot"
          style={{ backgroundColor: activePalette.vars.accent }}
          aria-hidden="true"
        />
        <span aria-hidden="true" style={{ fontSize: '0.72rem' }}>
          {open ? '▾' : '▴'}
        </span>
      </button>
    </div>
  );
}
