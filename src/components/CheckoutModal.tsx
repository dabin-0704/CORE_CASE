import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { CartItem, MemberProfile } from '../types';

export interface CompletedOrderPayload {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  address: string;
  grandTotal: number;
  itemCount: number;
}

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  grandTotal: number;
  memberProfile?: MemberProfile | null;
  userEmail?: string | null;
  onOrderComplete: (
    orderNumber?: string,
    payload?: CompletedOrderPayload
  ) => void;
  onTrackOrder?: (orderId: string, email: string) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  subtotal,
  discountAmount,
  shippingFee,
  grandTotal,
  memberProfile,
  userEmail,
  onOrderComplete,
  onTrackOrder,
}) => {
  const [formData, setFormData] = useState({
    recipient: '김소피아',
    email: '',
    phone: '010-9126-0070',
    postalCode: '06035',
    address: '서울특별시 강남구 압구정로 142',
    addressDetail: '코어스튜디오 타워 402호',
    deliveryNote: '부재 시 문 앞에 놓아주세요.',
    paymentMethod: 'kakaopay',
  });

  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setFormData((prev) => ({
      ...prev,
      recipient: memberProfile?.fullName || prev.recipient,
      email: memberProfile?.email || userEmail || prev.email,
    }));
  }, [isOpen, memberProfile, userEmail]);

  if (!isOpen) return null;

  const resolvedEmail =
    formData.email.trim() ||
    memberProfile?.email ||
    userEmail ||
    'guest@example.com';

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date();
    const ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}`;
    const generatedOrderNum = `CC-${ym}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    setOrderNumber(generatedOrderNum);
    setOrderConfirmed(true);
    onOrderComplete(generatedOrderNum, {
      orderNumber: generatedOrderNum,
      customerName: formData.recipient,
      customerEmail: resolvedEmail,
      address: `${formData.address} ${formData.addressDetail}`.trim(),
      grandTotal,
      itemCount: Math.max(1, items.length),
    });
  };

  const handleFinish = () => {
    setOrderConfirmed(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-gradient-to-br from-rose-50/95 via-white/95 to-sky-50/95 border border-white rounded-3xl overflow-hidden shadow-2xl my-8 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-900/10 bg-white/80 backdrop-blur-md">
          <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>안전 주문 결제 (SSL 256-bit Encrypted)</span>
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-500 hover:text-slate-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderConfirmed ? (
          /* Order Confirmation View */
          <div className="p-8 sm:p-12 text-center space-y-6 overflow-y-auto">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-black tracking-widest uppercase text-emerald-600 font-mono">
                ORDER COMPLETED
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                주문이 성공적으로 완료되었습니다!
              </h3>
              <p className="text-xs text-slate-600">
                주문 확인 알림톡이 고객님의 휴대폰으로 발송되었습니다.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="p-5 rounded-2xl bg-white/85 border border-slate-200 text-left text-xs space-y-3 shadow-sm">
              <div className="flex justify-between pb-2 border-b border-slate-900/10">
                <span className="text-slate-500">주문 번호</span>
                <span className="font-mono font-bold text-slate-900">{orderNumber}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-900/10">
                <span className="text-slate-500">받는 분</span>
                <span className="text-slate-900 font-medium">{formData.recipient} ({formData.phone})</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-900/10">
                <span className="text-slate-500">배송지</span>
                <span className="text-slate-900 text-right max-w-xs">{formData.address} {formData.addressDetail}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-900/10">
                <span className="text-slate-500">주문 상품</span>
                <span className="text-slate-900 font-medium">총 {items.length}개 상품</span>
              </div>
              <div className="flex justify-between items-baseline pt-1">
                <span className="font-bold text-slate-900">최종 결제 금액</span>
                <span className="text-lg font-black text-slate-900 font-mono tabular-nums">
                  ₩{grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="text-[11px] text-slate-600 flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-pink-500" />
              <span>안전한 에어캡 패키징으로 1~2영업일 이내 출고 예정입니다.</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {onTrackOrder && (
                <button
                  type="button"
                  onClick={() => {
                    onTrackOrder(orderNumber, resolvedEmail);
                    handleFinish();
                  }}
                  className="flex-1 py-3.5 rounded-xl bg-pink-500 text-white hover:bg-pink-400 font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-1.5"
                >
                  <span>실시간 배송 상태 조회</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={handleFinish}
                className="flex-1 py-3.5 rounded-xl bg-slate-900 text-white font-extrabold text-xs uppercase tracking-wider hover:bg-slate-800 transition-all shadow-lg"
              >
                쇼핑 계속하기
              </button>
            </div>
          </div>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleSubmitOrder} className="p-6 sm:p-8 space-y-6 overflow-y-auto">
            
            {/* 1. Recipient & Shipping Address */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                1. 배송지 정보
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-600 mb-1">받는 사람</label>
                  <input
                    type="text"
                    required
                    value={formData.recipient}
                    onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-600 mb-1">연락처</label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] text-slate-600 mb-1">
                  주문자 이메일 (주문 확인 및 비회원 배송조회용)
                </label>
                <input
                  type="email"
                  required
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-pink-400"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-600 mb-1">기본 주소</label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-600 mb-1">상세 주소</label>
                  <input
                    type="text"
                    required
                    value={formData.addressDetail}
                    onChange={(e) => setFormData({ ...formData, addressDetail: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-600 mb-1">배송 요청사항</label>
                  <input
                    type="text"
                    value={formData.deliveryNote}
                    onChange={(e) => setFormData({ ...formData, deliveryNote: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                  />
                </div>
              </div>
            </div>

            {/* 2. Payment Method Selector */}
            <div className="space-y-3 pt-4 border-t border-slate-900/10">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                2. 결제 수단 선택
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'kakaopay', label: '카카오페이', badge: '간편결제', color: 'bg-amber-400 text-black' },
                  { id: 'naverpay', label: '네이버페이', badge: '포인트적립', color: 'bg-emerald-500 text-white' },
                  { id: 'tosspay', label: '토스페이', badge: '1초결제', color: 'bg-blue-500 text-white' },
                  { id: 'creditcard', label: '신용/체크카드', badge: '무이자할부', color: 'bg-slate-800 text-white' },
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: pm.id })}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      formData.paymentMethod === pm.id
                        ? 'border-pink-400 bg-pink-50 shadow-sm'
                        : 'border-slate-200 bg-white/80 hover:border-pink-200 text-slate-600'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-900">{pm.label}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{pm.badge}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Final Order Summary */}
            <div className="p-4 rounded-2xl bg-white/85 border border-slate-200 space-y-2 text-xs shadow-sm">
              <div className="flex justify-between text-slate-600">
                <span>총 상품금액 ({items.length}종)</span>
                <span className="font-mono tabular-nums text-slate-900 font-semibold">₩{subtotal.toLocaleString()}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-pink-600 font-bold">
                  <span>할인 금액</span>
                  <span className="font-mono tabular-nums">-₩{discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>배송비</span>
                <span className="font-mono tabular-nums text-slate-900 font-semibold">
                  {shippingFee === 0 ? '무료' : `₩${shippingFee.toLocaleString()}`}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-900/10 flex justify-between items-baseline font-extrabold text-sm text-slate-900">
                <span>최종 결제 금액</span>
                <span className="text-xl font-mono tabular-nums">₩{grandTotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-slate-900 text-white font-extrabold text-xs uppercase tracking-wider hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <span>₩{grandTotal.toLocaleString()} 결제 승인 및 주문하기</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
