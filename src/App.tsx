import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import Lenis from 'lenis';
import {
  EcosystemType,
  GlassFinish,
  PRODUCTS,
  ProductFormat,
  TerrariumProduct,
} from './data/products';
import { Preloader } from './components/Preloader';
import { RouteCurtain, RouteCurtainHandle } from './components/RouteCurtain';
import { CustomCursor } from './components/CustomCursor';
import { Header, PageView } from './components/Header';
import { CatalogView, SortMode } from './components/CatalogView';
import { ProductDetailView } from './components/ProductDetailView';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { JournalView } from './components/JournalView';
import { AboutView } from './components/AboutView';
import { Footer } from './components/Footer';
import { FontSwitcher } from './components/FontSwitcher';

function runWithViewTransition(
  update: () => void,
  onFinished?: () => void
) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startVT = (
    document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready?: Promise<void>;
        updateCallbackDone?: Promise<void>;
        finished: Promise<void>;
      };
    }
  ).startViewTransition;

  if (reduced || typeof startVT !== 'function') {
    update();
    onFinished?.();
    return;
  }

  const transition = startVT.call(document, () => {
    flushSync(update);
  });

  transition.ready?.catch(() => {});
  transition.updateCallbackDone?.catch(() => {});
  transition.finished.catch(() => {}).finally(() => {
    onFinished?.();
  });
}

export function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<RouteCurtainHandle>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const catalogHeadingRef = useRef<HTMLHeadingElement>(null);
  const pdpHeadingRef = useRef<HTMLHeadingElement>(null);

  const [preloaderKey, setPreloaderKey] = useState(0);
  const [preloaderDone, setPreloaderDone] = useState(false);

  const [currentView, setCurrentView] = useState<PageView>('shop');
  const [selectedProduct, setSelectedProduct] = useState<TerrariumProduct>(PRODUCTS[0]);

  const [ecosystemFilter, setEcosystemFilter] = useState<'all' | EcosystemType>('all');
  const [glassFilter, setGlassFilter] = useState<'all' | GlassFinish>('all');
  const [sortMode, setSortMode] = useState<SortMode>('popular');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: PRODUCTS[0], format: 'ready', quantity: 1 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize Lenis smooth scrolling when motion is permitted
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    // Start paused while initial preloader is active
    lenis.stop();
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock page scroll while preloader or modal cart drawer is active
  useEffect(() => {
    const locked = !preloaderDone || cartOpen;
    document.documentElement.classList.toggle('is-scroll-locked', locked);

    if (lenisRef.current) {
      if (locked) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    }

    if (!preloaderDone) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

      const preventScroll = (e: Event) => {
        e.preventDefault();
      };

      const SCROLL_KEYS = new Set([
        'ArrowDown',
        'ArrowUp',
        'PageDown',
        'PageUp',
        'Space',
        ' ',
        'Home',
        'End',
      ]);

      const preventScrollKeys = (e: KeyboardEvent) => {
        if (SCROLL_KEYS.has(e.key) || SCROLL_KEYS.has(e.code)) {
          e.preventDefault();
        }
      };

      window.addEventListener('wheel', preventScroll, { passive: false });
      window.addEventListener('touchmove', preventScroll, { passive: false });
      window.addEventListener('keydown', preventScrollKeys, { passive: false });

      return () => {
        window.removeEventListener('wheel', preventScroll);
        window.removeEventListener('touchmove', preventScroll);
        window.removeEventListener('keydown', preventScrollKeys);
        document.documentElement.classList.remove('is-scroll-locked');
      };
    }

    return () => {
      document.documentElement.classList.remove('is-scroll-locked');
    };
  }, [preloaderDone, cartOpen]);

  const runEntryReveal = useCallback(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !appRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from('[data-reveal="masthead"]', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      })
        .from(
          '[data-reveal="rule"]',
          {
            scaleX: 0,
            duration: 0.75,
            ease: 'power3.inOut',
            clearProps: 'transform',
          },
          '-=0.45'
        )
        .from(
          '[data-reveal="nav-item"]',
          {
            y: 14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.5'
        )
        .from(
          '[data-reveal="line"]',
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        )
        .from(
          '[data-reveal="card-media"]',
          {
            clipPath: 'inset(100% 0% 0% 0% round 8px)',
            duration: 0.8,
            stagger: 0.07,
            ease: 'power4.out',
            clearProps: 'clipPath',
          },
          '-=0.4'
        );
    }, appRef);

    return () => ctx.revert();
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
    runEntryReveal();
  }, [runEntryReveal]);

  const handleReplayPreloader = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setCurrentView('shop');
    setPreloaderDone(false);
    setPreloaderKey((k) => k + 1);
  };

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (ecosystemFilter !== 'all' && p.ecosystem !== ecosystemFilter) return false;
      if (glassFilter !== 'all' && p.glass !== glassFilter) return false;
      if (q) {
        const haystack = `${p.nameFa} ${p.subtitleFa} ${p.code} ${p.ecosystemLabel} ${p.glassLabel}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortMode === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortMode === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => a.popularityRank - b.popularityRank);
  }, [ecosystemFilter, glassFilter, sortMode, searchQuery]);

  const relatedProducts = useMemo(
    () => PRODUCTS.filter((p) => p.id !== selectedProduct.id).slice(0, 3),
    [selectedProduct.id]
  );

  const handleNavigateRoute = (target: 'shop' | 'journal' | 'about') => {
    if (target === currentView) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target === 'shop' && currentView === 'pdp') {
      handleBackToShop();
      return;
    }

    if (curtainRef.current) {
      curtainRef.current.run(() => {
        setCurrentView(target);
      });
    } else {
      setCurrentView(target);
    }
  };

  const handleSelectProduct = (product: TerrariumProduct) => {
    runWithViewTransition(
      () => {
        setSelectedProduct(product);
        setCurrentView('pdp');
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      },
      () => {
        pdpHeadingRef.current?.focus();
      }
    );
  };

  const handleBackToShop = () => {
    runWithViewTransition(
      () => {
        setCurrentView('shop');
      },
      () => {
        catalogHeadingRef.current?.focus();
      }
    );
  };

  const handleEcosystemChange = (val: 'all' | EcosystemType) => {
    runWithViewTransition(() => setEcosystemFilter(val));
  };

  const handleGlassChange = (val: 'all' | GlassFinish) => {
    runWithViewTransition(() => setGlassFilter(val));
  };

  const handleSortCycle = () => {
    const next: SortMode =
      sortMode === 'popular'
        ? 'price-asc'
        : sortMode === 'price-asc'
          ? 'price-desc'
          : 'popular';
    runWithViewTransition(() => setSortMode(next));
  };

  const handleSearchChange = (val: string) => {
    if (currentView !== 'shop') {
      setCurrentView('shop');
    }
    runWithViewTransition(() => setSearchQuery(val));
  };

  const handleResetFilters = () => {
    runWithViewTransition(() => {
      setEcosystemFilter('all');
      setGlassFilter('all');
      setSearchQuery('');
    });
  };

  const handleAddToCart = (product: TerrariumProduct, format: ProductFormat, openDrawer = true) => {
    setCartItems((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.format === format);
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, format, quantity: 1 }];
    });

    if (openDrawer) {
      setCartOpen(true);
    } else {
      showToast(`«${product.nameFa}» به سبد خرید اضافه شد.`);
    }
  };

  const handleQuickAdd = (product: TerrariumProduct) => {
    const defaultFormat: ProductFormat = product.ecosystem === 'diy' ? 'diy' : 'ready';
    handleAddToCart(product, defaultFormat, false);
  };

  const handleUpdateQty = (productId: string, format: ProductFormat, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.format === format
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, format: ProductFormat) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.format === format))
    );
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div ref={appRef}>
      {!preloaderDone && (
        <Preloader key={preloaderKey} onComplete={handlePreloaderComplete} />
      )}
      <RouteCurtain ref={curtainRef} />
      <CustomCursor />

      <Header
        currentView={currentView}
        cartCount={cartCount}
        cartOpen={cartOpen}
        searchOpen={searchOpen}
        searchQuery={searchQuery}
        onNavigate={handleNavigateRoute}
        onToggleSearch={() => setSearchOpen((s) => !s)}
        onSearchChange={handleSearchChange}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        {currentView === 'shop' && (
          <CatalogView
            ref={catalogHeadingRef}
            products={filteredProducts}
            totalCount={PRODUCTS.length}
            ecosystemFilter={ecosystemFilter}
            glassFilter={glassFilter}
            sortMode={sortMode}
            searchQuery={searchQuery}
            onEcosystemChange={handleEcosystemChange}
            onGlassChange={handleGlassChange}
            onSortCycle={handleSortCycle}
            onResetFilters={handleResetFilters}
            onSelectProduct={handleSelectProduct}
            onQuickAdd={handleQuickAdd}
            onOpenJournal={() => handleNavigateRoute('journal')}
          />
        )}

        {currentView === 'pdp' && (
          <ProductDetailView
            ref={pdpHeadingRef}
            product={selectedProduct}
            relatedProducts={relatedProducts}
            onBack={handleBackToShop}
            onAddToCart={(product, format) => handleAddToCart(product, format, true)}
            onSelectRelated={handleSelectProduct}
          />
        )}

        {currentView === 'journal' && (
          <JournalView onBackToShop={() => handleNavigateRoute('shop')} />
        )}

        {currentView === 'about' && (
          <AboutView onBackToShop={() => handleNavigateRoute('shop')} />
        )}
      </main>

      <Footer onNavigate={handleNavigateRoute} onReplayPreloader={handleReplayPreloader} />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onOpenChange={setCartOpen}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}

      <FontSwitcher />
    </div>
  );
}
export default App;
