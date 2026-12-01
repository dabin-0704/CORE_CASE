import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Sparkles, Tag, Check } from 'lucide-react';
import { CartItem } from '../types';
import { AccessoryVisual } from './AccessoryVisual';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onProceedToCheckout: () => void;
  discountRate: number;
  onApplyCoupon: (code: string) => boolean;
  couponCode: string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  discountRate,
  onApplyCoupon,
  couponCode,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState(false);

  if (!isOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 30000;
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discountAmount = Math.floor(subtotal * discountRate);
  const discountedSubtotal = subtotal - discountAmount;
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || items.length === 0 ? 0 : 3000;
  const grandTotal = discountedSubtotal + shippingFee;

  const freeShippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const amountNeeded = FREE_SHIPPING_THRESHOLD - subtotal;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const ok = onApplyCoupon(couponInput.trim());
    if (ok) {
      setCouponSuccess(true);
      setCouponError('');
    } else {
      setCouponError('유효하지 않은 쿠폰 코드입니다. (추천: CORE10)');
      setCouponSuccess(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      aria-labelledby="slide-over-title"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-6 sm:pl-10">
        <div className="pointer-events-auto w-screen max-w-md bg-gradient-to-b from-rose-50/95 via-white/95 to-sky-50/95 border-l border-white flex flex-col justify-between shadow-2xl">
          
          {/* 1. Drawer Header */}
          <div className="p-6 border-b border-slate-900/10 bg-white/80 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-pink-500" />
                <span>쇼핑백 ({items.reduce((acc, cur) => acc + cur.quantity, 0)})</span>
              </h2>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-900/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress Indicator */}
            <div className="mt-4 p-3 rounded-xl bg-white/90 border border-slate-200/80 text-xs shadow-sm">
              <div className="flex justify-between items-center mb-1.5 font-medium">
                {amountNeeded > 0 ? (
                  <span className="text-slate-600">
                    <strong className="text-slate-900 font-mono tabular-nums">₩{amountNeeded.toLocaleString()}</strong> 더 담으면 무료배송!
                  </span>
                ) : (
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    무료배송 혜택이 적용되었습니다!
                  </span>
                )}
                <span className="text-slate-500 font-mono text-[11px]">
                  {freeShippingProgress}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-pink-400 to-sky-400 transition-all duration-500"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* 2. Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="py-20 text-center space-y-3">
                <div className="text-4xl">🛍️</div>
                <div className="text-sm font-bold text-slate-900">쇼핑백이 비어 있습니다.</div>
                <p className="text-xs text-slate-600">
                  도트코어, 엔젤코어, 발레코어의 감각적인 케이스를 담아보세요.
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-slate-900 text-white font-extrabold text-xs"
                >
                  상품 구경하러 가기
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.cartId}
                  className="flex gap-4 p-3.5 rounded-2xl bg-white/85 border border-white shadow-sm relative group"
                >
                  {/* Miniature Visual */}
                  <div className={`w-16 h-22 rounded-xl ${(item.selectedColor?.imageUrl || item.product.imageUrl) ? 'bg-white' : 'bg-gradient-to-b from-rose-50 to-sky-50'} border border-slate-200/70 flex items-center justify-center shrink-0 overflow-hidden p-1`}>
                    {(item.selectedColor?.imageUrl || item.product.imageUrl) ? (
                      <img
                        src={item.selectedColor?.imageUrl || item.product.imageUrl}
                        alt={item.product.koreanName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain rounded-md"
                      />
                    ) : (
                      <AccessoryVisual
                        category={item.product.category}
                        patternType={item.product.visualStyle.patternType}
                        accentColor={item.product.visualStyle.accentColor}
                        bgGradient={item.product.visualStyle.bgGradient}
                        size="sm"
                      />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between text-xs">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="font-bold text-slate-900 line-clamp-1">
                          {item.product.koreanName}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.cartId)}
                          className="text-slate-400 hover:text-rose-500 p-0.5"
                          title="삭제"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-slate-500 text-[11px] mt-0.5 space-y-0.5">
                        {item.selectedModel && <div>기종: {item.selectedModel}</div>}
                        {item.selectedColor?.name && (
                          <div>디자인/컬러: {item.selectedColor.name}</div>
                        )}
                        {item.selectedType && (
                          <div>타입: {item.selectedType}</div>
                        )}
                      </div>
                    </div>

                    {/* Quantity Stepper & Price */}
                    <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-900/10">
                      <div className="flex items-center border border-slate-200 rounded-lg bg-white">
                        <button
                          onClick={() => onUpdateQuantity(item.cartId, -1)}
                          className="px-2 py-0.5 text-slate-600 hover:text-slate-900"
                        >
                          -
                        </button>
                        <span className="px-2.5 text-[11px] font-bold font-mono text-slate-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.cartId, 1)}
                          className="px-2 py-0.5 text-slate-600 hover:text-slate-900"
                        >
                          +
                        </button>
                      </div>

                      <div className="font-mono font-bold text-sm text-slate-900 tabular-nums">
                        ₩{(item.unitPrice * item.quantity).toLocaleString()}
                      </div>
                    </div>
                  </div>

                </div>
              ))
            )}
          </div>

          {/* 3. Drawer Footer: Coupon & Summary */}
          {items.length > 0 && (
            <div className="p-6 border-t border-slate-900/10 bg-white/85 backdrop-blur-md space-y-4">
              
              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="쿠폰코드 (예: CORE10)"
                    className="w-full bg-white border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs text-slate-900 uppercase focus:outline-none focus:border-pink-400 font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900/10 hover:bg-slate-900/15 text-slate-900 font-bold text-xs"
                >
                  적용
                </button>
              </form>

              {couponSuccess && (
                <div className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                  <Check className="w-3 h-3" /> 웰컴 10% 할인이 적용되었습니다! ({couponCode})
                </div>
              )}
              {couponError && (
                <div className="text-[11px] text-rose-500 font-medium">
                  {couponError}
                </div>
              )}

              {/* Summary Calculations */}
              <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-900/10">
                <div className="flex justify-between">
                  <span>상품 합계</span>
                  <span className="text-slate-900 font-mono tabular-nums font-semibold">
                    ₩{subtotal.toLocaleString()}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-pink-600 font-bold">
                    <span>쿠폰 할인 (10%)</span>
                    <span className="font-mono tabular-nums">-₩{discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>배송비</span>
                  <span className="text-slate-900 font-mono tabular-nums font-semibold">
                    {shippingFee === 0 ? '무료' : `₩${shippingFee.toLocaleString()}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-900/10">
                  <span>총 결제 금액</span>
                  <span className="font-mono tabular-nums text-xl text-slate-900">
                    ₩{grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Checkout CTA Button */}
              <button
                onClick={onProceedToCheckout}
                className="w-full py-4 rounded-xl bg-slate-900 text-white font-extrabold text-xs tracking-wider uppercase hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>주문서 작성 / 결제하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
