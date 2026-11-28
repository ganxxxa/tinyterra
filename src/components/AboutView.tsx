interface AboutViewProps {
  onBackToShop: () => void;
}

export function AboutView({ onBackToShop }: AboutViewProps) {
  return (
    <section className="editorial-section container" aria-labelledby="about-heading">
      <div className="editorial-hero">
        <div>
          <span
            className="font-latin"
            style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--ink-soft)' }}
          >
            STUDIO TINY TERRA // TEHRAN
          </span>
          <h1 id="about-heading" className="editorial-title" style={{ marginTop: '0.5rem' }}>
            طراحی اکوسیستم‌های زنده در تیراژ محدود
          </h1>
        </div>
        <p className="editorial-lead">
          تینی‌ترا یک استودیوی کوچک طراحی گیاه‌شناسی در تهران است که میان زیبایی‌شناسی مینیمالِ ظروف
          شیشه‌ای و نظم زیست‌بوم‌های جنگلی پیوند برقرار می‌کند.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-block">
          <h3>چرا مجموعه کوچک و دست‌چین؟</h3>
          <p>
            به‌جای تولید انبوه، هر فصل فقط شش فرم شیشه‌ای و ترکیب گیاهی مشخص طراحی می‌شود. هر تراریوم
            پیش از ارسال، دو هفته در آتلیه تینی‌ترا قرنطینه و تثبیت می‌شود تا تعادل رطوبت و ریشه‌زایی آن
            تضمین گردد.
          </p>
        </div>
        <div className="about-block">
          <h3>سفارش هدیه سازمانی و مشاوره چیدمان</h3>
          <p>
            تمامی آثار هم به‌صورت آماده و کاشته‌شده و هم به‌عنوان کیت ساخت خانگی (DIY) با بسته‌بندی
            اختصاصی و ابزار استیل مشکی عرضه می‌شوند. برای سفارش‌های سازمانی و مشاوره نور محیط با ما در
            تماس باشید.
          </p>
        </div>
      </div>

      <div className="about-specs">
        <div className="trust-item">
          <span className="trust-index font-latin">ATELIER</span>
          <h3 className="trust-title">آتلیه تهران</h3>
          <p className="trust-desc">شنبه تا پنج‌شنبه، ساعت ۱۰ تا ۱۸ (مراجعه حضوری با هماهنگی قبلی)</p>
        </div>
        <div className="trust-item">
          <span className="trust-index font-latin">CONTACT</span>
          <h3 className="trust-title">ارتباط مستقیم</h3>
          <p className="trust-desc" dir="ltr" style={{ textAlign: 'right' }}>
            hello@tinyterra.ir · @tinyterra.studio
          </p>
        </div>
        <div className="trust-item">
          <span className="trust-index font-latin">PACKAGING</span>
          <h3 className="trust-title">بسته‌بندی دوستدار محیط‌زیست</h3>
          <p className="trust-desc">محافظ‌های کاغذی و کارتن‌های قالب‌گیری‌شده بدون پلاستیک حباب‌دار اضافه</p>
        </div>
      </div>

      <div style={{ marginTop: '2.5rem' }}>
        <button type="button" className="filter-pill is-active" onClick={onBackToShop}>
          بازگشت به فروشگاه
        </button>
      </div>
    </section>
  );
}
