import { forwardRef } from 'react';
import { EcosystemType, GlassFinish, TerrariumProduct } from '../data/products';
import { formatToman, toPersianDigits } from '../utils/format';

export type SortMode = 'popular' | 'price-asc' | 'price-desc';

interface CatalogViewProps {
  products: TerrariumProduct[];
  totalCount: number;
  ecosystemFilter: 'all' | EcosystemType;
  glassFilter: 'all' | GlassFinish;
  sortMode: SortMode;
  searchQuery: string;
  onEcosystemChange: (val: 'all' | EcosystemType) => void;
  onGlassChange: (val: 'all' | GlassFinish) => void;
  onSortCycle: () => void;
  onResetFilters: () => void;
  onSelectProduct: (product: TerrariumProduct) => void;
  onQuickAdd: (product: TerrariumProduct) => void;
  onOpenJournal: () => void;
}

const ECOSYSTEM_OPTIONS: { key: 'all' | EcosystemType; label: string }[] = [
  { key: 'all', label: 'همه' },
  { key: 'closed', label: 'بسته' },
  { key: 'open', label: 'باز' },
  { key: 'diy', label: 'کیت ساخت' },
];

const GLASS_OPTIONS: { key: GlassFinish; label: string; className: string }[] = [
  { key: 'clear', label: 'شیشه شفاف', className: 'swatch-btn--clear' },
  { key: 'smoked', label: 'شیشه دودی', className: 'swatch-btn--smoked' },
  { key: 'tinted', label: 'شیشه زیتونی', className: 'swatch-btn--tinted' },
];

const SORT_LABELS: Record<SortMode, string> = {
  popular: 'محبوب‌ترین',
  'price-asc': 'ارزان‌ترین',
  'price-desc': 'گران‌ترین',
};

export const CatalogView = forwardRef<HTMLHeadingElement, CatalogViewProps>(
  function CatalogView(
    {
      products,
      totalCount,
      ecosystemFilter,
      glassFilter,
      sortMode,
      searchQuery,
      onEcosystemChange,
      onGlassChange,
      onSortCycle,
      onResetFilters,
      onSelectProduct,
      onQuickAdd,
      onOpenJournal,
    },
    headingRef
  ) {
    return (
      <section className="catalog-section container" aria-labelledby="catalog-heading">
        <div className="catalog-header-row" data-reveal="line">
          <h1
            id="catalog-heading"
            ref={headingRef}
            className="catalog-title"
            tabIndex={-1}
          >
            تراریوم‌ها
          </h1>
          <span className="catalog-count">
            {searchQuery
              ? `${toPersianDigits(products.length)} نتیجه برای «${searchQuery}»`
              : `${toPersianDigits(products.length)} از ${toPersianDigits(totalCount)} اثر دست‌ساز`}
          </span>
        </div>

        <div className="filter-toolbar" data-reveal="line" role="region" aria-label="فیلتر تراریوم‌ها">
          <div className="filter-group">
            <span className="filter-label">نوع:</span>
            {ECOSYSTEM_OPTIONS.map((opt) => {
              const active = ecosystemFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  className={`filter-pill ${active ? 'is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => onEcosystemChange(opt.key)}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="filter-group filter-group--center">
            <span className="filter-label">شیشه:</span>
            {GLASS_OPTIONS.map((opt) => {
              const active = glassFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  className={`swatch-btn ${opt.className} ${active ? 'is-active' : ''}`}
                  aria-label={opt.label}
                  aria-pressed={active}
                  title={opt.label}
                  onClick={() => onGlassChange(active ? 'all' : opt.key)}
                />
              );
            })}
          </div>

          <div className="filter-group filter-group--end">
            <span className="filter-label">مرتب‌سازی:</span>
            <button
              type="button"
              className="filter-pill"
              onClick={onSortCycle}
              aria-label={`مرتب‌سازی بر اساس ${SORT_LABELS[sortMode]}؛ برای تغییر کلیک کنید`}
            >
              {SORT_LABELS[sortMode]}
            </button>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="empty-state">
            <p>تراریومی با این فیلتر یا عبارت جستجو پیدا نشد.</p>
            <button type="button" className="filter-pill is-active" onClick={onResetFilters}>
              نمایش همه تراریوم‌ها
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <article
                key={product.id}
                className="product-card"
                style={{ viewTransitionName: `card-${product.id}` }}
              >
                <div className="product-media-frame" data-reveal="card-media" data-cursor="view">
                  <button
                    type="button"
                    className="product-card-trigger"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`مشاهده جزئیات ${product.nameFa}`}
                  >
                    <img
                      src={product.image}
                      alt={`${product.nameFa} — ${product.subtitleFa}`}
                      className="product-media-img"
                      style={{ viewTransitionName: `terrarium-${product.id}` }}
                    />
                  </button>

                  {product.badgeFa && <span className="product-badge">{product.badgeFa}</span>}

                  <button
                    type="button"
                    className="quick-add-btn"
                    onClick={() => onQuickAdd(product)}
                    aria-label={`افزودن سریع ${product.nameFa} به سبد خرید`}
                  >
                    افزودن سریع +
                  </button>
                </div>

                <div className="product-meta">
                  <div className="product-title-row">
                    <button
                      type="button"
                      className="product-card-trigger"
                      style={{ width: 'auto' }}
                      onClick={() => onSelectProduct(product)}
                    >
                      <h2 className="product-name">{product.nameFa}</h2>
                    </button>
                    <span className="product-price">{formatToman(product.price)}</span>
                  </div>
                  <div className="product-subrow">
                    <span>{product.dimensions}</span>
                    <span className="font-latin" style={{ fontSize: '0.72rem' }}>
                      {product.code}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="trust-strip" aria-label="تضمین‌های تینی‌ترا">
          <div className="trust-item">
            <span className="trust-index font-latin">01 // DELIVERY</span>
            <h3 className="trust-title">ارسال ایمن تهران و شهرستان</h3>
            <p className="trust-desc">
              ارسال همان‌روز با پیک اختصاصی در تهران و بسته‌بندی ضدضربه فوم و کارتن دوجداره برای سراسر ایران.
            </p>
          </div>
          <div className="trust-item">
            <span className="trust-index font-latin">02 // GUARANTEE</span>
            <h3 className="trust-title">ضمانت سلامت ۷ روزه شیشه و گیاه</h3>
            <p className="trust-desc">
              در صورت آسیب به شیشه یا گیاه در مسیر ارسال، بدون هزینه اضافی اثر جدید برایتان ارسال می‌شود.
            </p>
          </div>
          <div className="trust-item">
            <span className="trust-index font-latin">03 // CARE RITUAL</span>
            <h3 className="trust-title">کارت هدیه رایگان و راهنمای نگهداری</h3>
            <p className="trust-desc">
              همراه هر سفارش، دفترچه مصور فارسی و{' '}
              <button
                type="button"
                onClick={onOpenJournal}
                style={{
                  border: 0,
                  background: 'transparent',
                  padding: 0,
                  textDecoration: 'underline',
                  fontWeight: 600,
                }}
              >
                راهنمای آناتومی ۵ لایه تراریوم
              </button>{' '}
              تقدیم می‌شود.
            </p>
          </div>
        </div>
      </section>
    );
  }
);
