import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ProductFormat, TerrariumProduct } from '../data/products';
import { formatToman, toPersianDigits } from '../utils/format';

export interface CartItem {
  product: TerrariumProduct;
  format: ProductFormat;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onOpenChange: (isOpen: boolean) => void;
  onUpdateQty: (productId: string, format: ProductFormat, delta: number) => void;
  onRemoveItem: (productId: string, format: ProductFormat) => void;
  onClearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 3000000;

export function CartDrawer({
  open,
  items,
  onOpenChange,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);

  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [giftEnabled, setGiftEnabled] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [cityDelivery, setCityDelivery] = useState<'tehran' | 'iran'>('tehran');
  const [address, setAddress] = useState('');
  const [orderCode, setOrderCode] = useState('');

  const getItemUnitPrice = (item: CartItem) =>
    item.format === 'diy' && typeof item.product.diyPrice === 'number'
      ? item.product.diyPrice
      : item.product.price;

  const subtotal = items.reduce((sum, item) => sum + getItemUnitPrice(item) * item.quantity, 0);
  const shippingRatio = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const closeDrawer = useCallback(() => {
    const scroller = scrollerRef.current;
    const dialog = dialogRef.current;
    if (!scroller || !dialog || !dialog.open) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' as ScrollBehavior });
      dialog.close();
      onOpenChange(false);
      return;
    }

    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }, [onOpenChange]);

  // Set up IntersectionObserver + fallback backdrop scroll listener (per navigation-drawer guide)
  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 1);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && dialog.open) {
          dialog.close();
          setStep((prev) => (prev === 'success' ? 'cart' : prev));
          onOpenChange(false);
        }
        if (entry.intersectionRatio === 1 && dialog.open) {
          onOpenChange(true);
        }
      },
      { root: dialog, threshold: [visibleThreshold, 1] }
    );

    observer.observe(sheet);

    let cleanupScroll: (() => void) | undefined;
    if (!CSS.supports('animation-timeline: scroll()')) {
      const onScroll = () => {
        const width = Math.max(sheet.offsetWidth, 1);
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
        dialog.style.setProperty('--drawer-backdrop', String(ratio));
      };
      scroller.addEventListener('scroll', onScroll, { passive: true });
      cleanupScroll = () => scroller.removeEventListener('scroll', onScroll);
    }

    const onCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    };

    const onDialogClick = (event: MouseEvent) => {
      if (!sheet.contains(event.target as Node)) {
        closeDrawer();
      }
    };

    dialog.addEventListener('cancel', onCancel);
    dialog.addEventListener('click', onDialogClick);

    return () => {
      observer.disconnect();
      cleanupScroll?.();
      dialog.removeEventListener('cancel', onCancel);
      dialog.removeEventListener('click', onDialogClick);
    };
  }, [closeDrawer, onOpenChange]);

  // Synchronize prop `open` -> showModal + smooth scroll open
  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller) return;

    if (open && !dialog.open) {
      if (step === 'success' && items.length > 0) {
        setStep('cart');
      }
      let cancelled = false;
      (async () => {
        dialog.showModal();
        if (!CSS.supports('scroll-initial-target', 'nearest')) {
          scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' as ScrollBehavior });
          await new Promise<void>((r) =>
            requestAnimationFrame(() => requestAnimationFrame(() => r()))
          );
        }
        if (!cancelled) {
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          scroller.scrollTo({
            left: 0,
            behavior: reduced ? ('instant' as ScrollBehavior) : 'auto',
          });
        }
      })();
      return () => {
        cancelled = true;
      };
    } else if (!open && dialog.open) {
      closeDrawer();
    }
  }, [open, closeDrawer, step, items.length]);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    setOrderCode(`TT-۱۴۰۵-${toPersianDigits(randomDigits)}`);
    setStep('success');
    onClearCart();
  };

  const handleContinueShopping = () => {
    setStep('cart');
    closeDrawer();
  };

  return (
    <dialog ref={dialogRef} id="cart-drawer" className="CartDrawer" aria-label="سبد خرید">
      <div ref={scrollerRef} className="CartDrawer-scroller" dir="ltr">
        <aside ref={sheetRef} className="CartDrawer-sheet" dir="rtl">
          <div className="drawer-header">
            <h2 className="drawer-title">
              {step === 'cart' && `سبد خرید (${toPersianDigits(items.reduce((a, i) => a + i.quantity, 0))})`}
              {step === 'checkout' && 'تکمیل سفارش (نسخه دمو)'}
              {step === 'success' && 'سفارش ثبت شد'}
            </h2>
            <button
              id="cart-drawer-close"
              type="button"
              className="drawer-close-btn"
              onClick={closeDrawer}
              aria-label="بستن سبد خرید"
              autoFocus
            >
              بستن ×
            </button>
          </div>

          <div style={{ overflowY: 'auto' }}>
            {step === 'cart' && (
              <>
                <div className="drawer-shipping-bar">
                  {remainingForFreeShipping === 0 && items.length > 0 ? (
                    <span>ارسال اختصاصی این سفارش برای شما رایگان است.</span>
                  ) : (
                    <span>
                      {items.length === 0
                        ? `ارسال رایگان برای سفارش‌های بالای ${formatToman(FREE_SHIPPING_THRESHOLD)}`
                        : `${formatToman(remainingForFreeShipping)} تا ارسال رایگان باقی مانده است`}
                    </span>
                  )}
                  <div className="drawer-shipping-track">
                    <div className="drawer-shipping-fill" style={{ width: `${shippingRatio}%` }} />
                  </div>
                </div>

                {items.length === 0 ? (
                  <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', marginTop: '2rem' }}>
                    سبد خرید شما در حال حاضر خالی است. می‌توانید از بین تراریوم‌های کلکسیون انتخاب کنید.
                  </p>
                ) : (
                  <>
                    <div className="cart-items-list">
                      {items.map((item) => {
                        const unitPrice = getItemUnitPrice(item);
                        return (
                          <div key={`${item.product.id}-${item.format}`} className="cart-item">
                            <img
                              src={item.product.image}
                              alt={item.product.nameFa}
                              className="cart-item-img"
                            />
                            <div className="cart-item-body">
                              <div className="cart-item-top">
                                <span className="cart-item-name">{item.product.nameFa}</span>
                                <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                                  {formatToman(unitPrice * item.quantity)}
                                </span>
                              </div>
                              <span className="cart-item-format">
                                {item.format === 'diy' ? 'کیت ساخت خانگی (DIY)' : 'آماده و کاشته‌شده'} ·{' '}
                                <span className="font-latin">{item.product.code}</span>
                              </span>
                              <div className="cart-item-controls">
                                <div className="qty-stepper">
                                  <button
                                    type="button"
                                    aria-label={`کاهش تعداد ${item.product.nameFa}`}
                                    onClick={() => onUpdateQty(item.product.id, item.format, -1)}
                                  >
                                    −
                                  </button>
                                  <span>{toPersianDigits(item.quantity)}</span>
                                  <button
                                    type="button"
                                    aria-label={`افزایش تعداد ${item.product.nameFa}`}
                                    onClick={() => onUpdateQty(item.product.id, item.format, 1)}
                                  >
                                    +
                                  </button>
                                </div>
                                <button
                                  type="button"
                                  className="remove-item-btn"
                                  onClick={() => onRemoveItem(item.product.id, item.format)}
                                >
                                  حذف
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="gift-box">
                      <label className="gift-checkbox-label">
                        <input
                          type="checkbox"
                          checked={giftEnabled}
                          onChange={(e) => setGiftEnabled(e.target.checked)}
                        />
                        <span>افزودن کارت هدیه دست‌نویس (رایگان)</span>
                      </label>
                      {giftEnabled && (
                        <textarea
                          className="gift-textarea"
                          placeholder="متن پیام هدیه شما..."
                          value={giftNote}
                          onChange={(e) => setGiftNote(e.target.value)}
                        />
                      )}
                    </div>
                  </>
                )}
              </>
            )}

            {step === 'checkout' && (
              <form id="demo-checkout-form" className="checkout-form" onSubmit={handleCheckoutSubmit}>
                <div className="checkout-field">
                  <label htmlFor="checkout-name">نام و نام خانوادگی</label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    placeholder="مثلاً سارا محمدی"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
                <div className="checkout-field">
                  <label htmlFor="checkout-phone">شماره موبایل</label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    dir="ltr"
                    required
                    placeholder="0912 000 0000"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                  />
                </div>
                <div className="checkout-field">
                  <label>روش ارسال</label>
                  <div className="delivery-options">
                    <label
                      className={`delivery-option ${cityDelivery === 'tehran' ? 'is-selected' : ''}`}
                    >
                      <span>
                        <input
                          type="radio"
                          name="delivery"
                          checked={cityDelivery === 'tehran'}
                          onChange={() => setCityDelivery('tehran')}
                          style={{ marginInlineEnd: '0.4rem' }}
                        />
                        پیک اختصاصی تهران (همان‌روز)
                      </span>
                      <span>{remainingForFreeShipping === 0 ? 'رایگان' : '۱۴۰,۰۰۰ تومان'}</span>
                    </label>
                    <label
                      className={`delivery-option ${cityDelivery === 'iran' ? 'is-selected' : ''}`}
                    >
                      <span>
                        <input
                          type="radio"
                          name="delivery"
                          checked={cityDelivery === 'iran'}
                          onChange={() => setCityDelivery('iran')}
                          style={{ marginInlineEnd: '0.4rem' }}
                        />
                        بسته‌بندی ضدضربه شهرستان
                      </span>
                      <span>{remainingForFreeShipping === 0 ? 'رایگان' : '۱۸۰,۰۰۰ تومان'}</span>
                    </label>
                  </div>
                </div>
                <div className="checkout-field">
                  <label htmlFor="checkout-address">نشانی دقیق</label>
                  <textarea
                    id="checkout-address"
                    required
                    rows={3}
                    placeholder="شهر، خیابان، پلاک و واحد..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
              </form>
            )}

            {step === 'success' && (
              <div className="order-success">
                <span className="order-code-pill">کد پیگیری: {orderCode}</span>
                <p style={{ margin: 0, fontWeight: 600 }}>
                  {customerName ? `${customerName} عزیز، ` : ''}سفارش نمایشی شما با موفقیت ثبت شد.
                </p>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                  این یک پرداخت شبیه‌سازی‌شده برای نمایش جریان خرید تینی‌ترا به مشتری است. در نسخه نهایی،
                  اتصال مستقیم به درگاه زرین‌پال یا پی‌‌پینگ قرار می‌گیرد.
                </p>
              </div>
            )}
          </div>

          <div className="drawer-footer">
            {step === 'cart' && items.length > 0 && (
              <>
                <div className="drawer-total-row">
                  <span>جمع کل</span>
                  <span>{formatToman(subtotal)}</span>
                </div>
                <button
                  type="button"
                  className="pdp-cta-btn"
                  onClick={() => setStep('checkout')}
                >
                  ادامه و ثبت سفارش
                </button>
              </>
            )}

            {step === 'checkout' && (
              <>
                <div className="drawer-total-row">
                  <span>مبلغ قابل پرداخت</span>
                  <span>{formatToman(subtotal)}</span>
                </div>
                <button type="submit" form="demo-checkout-form" className="pdp-cta-btn">
                  پرداخت امن زرین‌پال (شبیه‌سازی)
                </button>
                <button
                  type="button"
                  className="filter-pill"
                  style={{ width: '100%' }}
                  onClick={() => setStep('cart')}
                >
                  بازگشت به سبد خرید
                </button>
              </>
            )}

            {step === 'success' && (
              <button type="button" className="pdp-cta-btn" onClick={handleContinueShopping}>
                بازگشت به فروشگاه
              </button>
            )}
          </div>
        </aside>
      </div>
    </dialog>
  );
}
