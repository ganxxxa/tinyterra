import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { JOURNAL_ESSAYS, TERRARIUM_LAYERS } from '../data/products';

interface JournalViewProps {
  onBackToShop: () => void;
}

export function JournalView({ onBackToShop }: JournalViewProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-journal-row]', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="editorial-section container" aria-labelledby="journal-heading">
      <div className="editorial-hero">
        <div>
          <span
            className="font-latin"
            style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--ink-soft)' }}
          >
            BOTANICAL ARCHIVE // CARE GUIDE
          </span>
          <h1 id="journal-heading" className="editorial-title" style={{ marginTop: '0.5rem' }}>
            آناتومی یک دنیای مینیاتوری و اصول نگهداری
          </h1>
        </div>
        <p className="editorial-lead">
          تراریوم بسته یک چرخه طبیعی خودپایدار است. شناخت پنج لایه بستر و ریتم نور در فضاهای آپارتمانی
          کمک می‌کند اثر شما سال‌ها سبز و متعادل بماند.
        </p>
      </div>

      <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>پنج لایه حیاتی تراریوم بسته</h2>
      <div className="layers-list">
        {TERRARIUM_LAYERS.map((layer) => (
          <div key={layer.step} className="layer-row" data-journal-row>
            <span className="layer-step">{layer.step}</span>
            <span className="layer-name">{layer.titleFa}</span>
            <p className="layer-role">{layer.roleFa}</p>
            <span className="layer-latin font-latin">{layer.latinTag}</span>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: '1.15rem', marginBottom: '1.25rem' }}>یادداشت‌های کوتاه نگهداری</h2>
      <div className="essays-grid">
        {JOURNAL_ESSAYS.map((essay) => (
          <article key={essay.id} className="essay-card" data-journal-row>
            <div className="essay-meta">
              <span>
                {essay.index} · {essay.tagFa}
              </span>
              <span>{essay.readTimeFa}</span>
            </div>
            <h3 className="essay-title">{essay.titleFa}</h3>
            <p className="essay-summary">{essay.summaryFa}</p>
            <ul className="essay-points">
              {essay.pointsFa.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div style={{ marginTop: '3rem' }}>
        <button type="button" className="filter-pill is-active" onClick={onBackToShop}>
          مشاهده کلکسیون تراریوم‌ها
        </button>
      </div>
    </section>
  );
}
