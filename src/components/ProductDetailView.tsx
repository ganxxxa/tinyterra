import { forwardRef, useState } from 'react';
import { ProductFormat, TerrariumProduct } from '../data/products';
import { formatToman } from '../utils/format';

interface ProductDetailViewProps {
  product: TerrariumProduct;
  relatedProducts: TerrariumProduct[];
  onBack: () => void;
  onAddToCart: (product: TerrariumProduct, format: ProductFormat) => void;
  onSelectRelated: (product: TerrariumProduct) => void;
}

export const ProductDetailView = forwardRef<HTMLHeadingElement, ProductDetailViewProps>(
  function ProductDetailView(
    { product, relatedProducts, onBack, onAddToCart, onSelectRelated },
    headingRef
  ) {
    const hasBothFormats = typeof product.diyPrice === 'number';
    const [format, setFormat] = useState<ProductFormat>(
      product.ecosystem === 'diy' ? 'diy' : 'ready'
    );

    const activePrice =
      format === 'diy' && typeof product.diyPrice === 'number' ? product.diyPrice : product.price;
    const activeIncluded = format === 'diy' ? product.includedDiyFa : product.includedReadyFa;

    return (
      <section className="pdp-section container" aria-labelledby="pdp-heading">
        <button type="button" className="pdp-back-btn" onClick={onBack}>
          <span aria-hidden="true">→</span>
          <span>بازگشت به فروشگاه</span>
        </button>

        <div className="pdp-layout">
          <div className="pdp-media-box">
            <img
              src={product.image}
              alt={`${product.nameFa} — ${product.subtitleFa}`}
              className="pdp-media-img"
              style={{ viewTransitionName: `terrarium-${product.id}` }}
            />
          </div>

          <div className="pdp-info">
            <div className="pdp-code-row">
              <span>
                نوع {product.ecosystemLabel} · شیشه {product.glassLabel}
              </span>
              <span className="font-latin" style={{ fontWeight: 700 }}>
                {product.code}
              </span>
            </div>

            <div>
              <h1 id="pdp-heading" ref={headingRef} className="pdp-title" tabIndex={-1}>
                {product.nameFa}
              </h1>
              <p className="pdp-subtitle" style={{ marginTop: '0.5rem' }}>
                {product.subtitleFa}
              </p>
            </div>

            <div className="pdp-price">{formatToman(activePrice)}</div>

            {hasBothFormats && (
              <div className="pdp-format-block">
                <span className="pdp-block-label">نوع سفارش:</span>
                <div className="pdp-format-pills" role="group" aria-label="انتخاب نوع سفارش">
                  <button
                    type="button"
                    className={`filter-pill ${format === 'ready' ? 'is-active' : ''}`}
                    aria-pressed={format === 'ready'}
                    onClick={() => setFormat('ready')}
                  >
                    آماده و کاشته‌شده
                  </button>
                  <button
                    type="button"
                    className={`filter-pill ${format === 'diy' ? 'is-active' : ''}`}
                    aria-pressed={format === 'diy'}
                    onClick={() => setFormat('diy')}
                  >
                    کیت ساخت خانگی (DIY)
                  </button>
                </div>
              </div>
            )}

            <div className="pdp-care-grid" aria-label="مشخصات نگهداری">
              <div className="pdp-care-chip">
                <span className="pdp-care-k">نور موردنیاز</span>
                <span className="pdp-care-v">{product.care.light}</span>
              </div>
              <div className="pdp-care-chip">
                <span className="pdp-care-k">آبیاری</span>
                <span className="pdp-care-v">{product.care.water}</span>
              </div>
              <div className="pdp-care-chip">
                <span className="pdp-care-k">سطح نگهداری</span>
                <span className="pdp-care-v">{product.care.difficulty}</span>
              </div>
            </div>

            <button
              type="button"
              className="pdp-cta-btn"
              onClick={() => onAddToCart(product, format)}
            >
              افزودن به سبد خرید — {formatToman(activePrice)}
            </button>

            <p className="pdp-trust-note">
              بسته‌بندی ایمن ویژه حمل شیشه و گیاه زنده · ضمانت تعویض ۷ روزه · ابعاد {product.dimensions}
            </p>

            <div className="pdp-accordions">
              <details className="pdp-accordion" open>
                <summary>
                  <span>محتویات داخل جعبه</span>
                  <span className="pdp-accordion-icon" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="pdp-accordion-body">
                  <ul>
                    {activeIncluded.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </details>

              <details className="pdp-accordion">
                <summary>
                  <span>داستان و نگهداری این اکوسیستم</span>
                  <span className="pdp-accordion-icon" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="pdp-accordion-body">
                  <p style={{ margin: '0 0 0.5rem' }}>{product.storyFa}</p>
                  <p style={{ margin: 0 }}>رطوبت ایده‌آل: {product.care.humidity}</p>
                </div>
              </details>

              <details className="pdp-accordion">
                <summary>
                  <span>نحوه ارسال در تهران و شهرستان</span>
                  <span className="pdp-accordion-icon" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="pdp-accordion-body">
                  <p style={{ margin: 0 }}>
                    سفارش‌های تهران با پیک اختصاصی در همان روز (به‌صورت آماده یا کیت) ارسال می‌شوند.
                    برای سایر شهرها، بسته‌بندی تفکیک‌شده و مقاوم در برابر ضربه با ضمانت سلامت ارسال می‌گردد.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>

        <div className="pdp-related">
          <h2 className="pdp-related-title">دیگر آثار تینی‌ترا</h2>
          <div className="pdp-related-grid">
            {relatedProducts.map((rel) => (
              <article key={rel.id} className="product-card">
                <div className="product-media-frame" data-cursor="view">
                  <button
                    type="button"
                    className="product-card-trigger"
                    onClick={() => onSelectRelated(rel)}
                    aria-label={`مشاهده ${rel.nameFa}`}
                  >
                    <img
                      src={rel.image}
                      alt={rel.nameFa}
                      className="product-media-img"
                      style={{ viewTransitionName: `related-${rel.id}` }}
                    />
                  </button>
                </div>
                <div className="product-meta">
                  <div className="product-title-row">
                    <span className="product-name">{rel.nameFa}</span>
                    <span className="product-price">{formatToman(rel.price)}</span>
                  </div>
                  <div className="product-subrow">
                    <span>{rel.dimensions}</span>
                    <span className="font-latin" style={{ fontSize: '0.72rem' }}>
                      {rel.code}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }
);
