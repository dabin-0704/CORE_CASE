import React, { useState, useEffect } from 'react';
import {
  X,
  Search,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  Heart,
  UserCheck,
} from 'lucide-react';
import { CartItem, MemberOrderSummary, MemberProfile } from '../types';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialOrderId?: string;
  initialEmail?: string;
  memberProfile?: MemberProfile | null;
  userEmail?: string | null;
  memberOrders?: MemberOrderSummary[];
  sessionOrderItemsByNumber?: Record<string, CartItem[]>;
}

interface TrackingStage {
  title: string;
  desc: string;
  date: string;
  completed: boolean;
  current: boolean;
}

interface TrackingResult {
  orderId: string;
  orderDate: string;
  recipientName: string;
  email: string;
  destination: string;
  courier: string;
  trackingNumber: string;
  status: 'processing' | 'crafting' | 'in_transit' | 'delivered';
  statusLabel: string;
  estimatedDelivery: string;
  items: {
    name: string;
    model: string;
    optionLabel: string;
    price: number;
    core?: 'dot' | 'angel' | 'ballet';
  }[];
  timeline: {
    time: string;
    location: string;
    status: string;
  }[];
  stages: TrackingStage[];
}

// Mock database of tracking data for realistic lookups
const MOCK_TRACKING_DATA: Record<string, TrackingResult> = {
  'CC-202611-8492': {
    orderId: 'CC-202611-8492',
    orderDate: '2026.11.01 14:22',
    recipientName: '김소피아',
    email: 'sophia.kim@example.com',
    destination: '서울특별시 코어구 파스텔로 9999 코어스튜디오 타워 402호',
    courier: 'CJ대한통운',
    trackingNumber: '6842-9901-2231',
    status: 'in_transit',
    statusLabel: '간선상차 (배송 중)',
    estimatedDelivery: '내일(수) 오후 2시~4시 도착 예정',
    items: [
      {
        name: '러블리 핑크 리본 체크 패턴 아이폰케이스',
        model: 'iPhone 17 Pro',
        optionLabel: '기본 디자인',
        price: 12000,
        core: 'ballet',
      },
      {
        name: '감성 리본톡 맥세이프 스마트톡',
        model: 'MagSafe',
        optionLabel: '핑크리본',
        price: 8000,
        core: 'ballet',
      },
    ],
    timeline: [
      { time: '2026.11.02 18:30', location: '서울 강남 직영 터미널', status: '배달 출발 (기사님: 김*철)' },
      { time: '2026.11.02 09:15', location: '수도권 동남권 Hub', status: '간선하차 및 분류 완료' },
      { time: '2026.11.01 20:40', location: '성수 CORE 로지스틱스 센터', status: 'CJ대한통운 집하 완료' },
      { time: '2026.11.01 16:10', location: 'CORE_CASE 물류 센터', status: '친환경 완충 패키징 & 출고 준비 완료' },
    ],
    stages: [
      { title: '주문 접수', desc: '결제 확인 완료', date: '11.01 14:22', completed: true, current: false },
      { title: '상품 준비 & 포장', desc: '출고 준비 완료', date: '11.01 16:10', completed: true, current: false },
      { title: '택배사 배송 중', desc: 'CJ대한통운 간선 상차', date: '11.02 18:30', completed: true, current: true },
      { title: '배송 완료', desc: '도착 예정', date: '11.03 예정', completed: false, current: false },
    ],
  },
  'CC-202611-4190': {
    orderId: 'CC-202611-4190',
    orderDate: '2026.11.02 11:05',
    recipientName: '박준호',
    email: 'junho.park@example.com',
    destination: '부산광역시 픽셀구 도트로 8888 스티치아케이드 305호',
    courier: 'CJ대한통운',
    trackingNumber: '배송 준비 중',
    status: 'crafting',
    statusLabel: '상품 준비 & 출고 대기 중',
    estimatedDelivery: '이번 주 목요일 출고 예정',
    items: [
      {
        name: '스티치 픽셀 에포글라스 케이스',
        model: 'Galaxy S25 Ultra',
        optionLabel: 'Blush Pink Stitch',
        price: 10000,
        core: 'dot',
      },
    ],
    timeline: [
      { time: '2026.11.02 13:00', location: 'CORE_CASE 물류 센터', status: '옵션 확인 및 완충 포장 진행 중' },
      { time: '2026.11.02 11:05', location: '온라인 주문 시스템', status: '주문 정상 접수' },
    ],
    stages: [
      { title: '주문 접수', desc: '결제 완료', date: '11.02 11:05', completed: true, current: false },
      { title: '상품 준비 & 포장', desc: '완충 포장 진행 중', date: '11.02 13:00', completed: false, current: true },
      { title: '택배사 배송 중', desc: '송장 출력 대기', date: '출고 준비', completed: false, current: false },
      { title: '배송 완료', desc: '배송 전', date: '-', completed: false, current: false },
    ],
  },
  'CC-202611-1024': {
    orderId: 'CC-202611-1024',
    orderDate: '2026.10.29 09:30',
    recipientName: '이지은',
    email: 'jieun.lee@example.com',
    destination: '경기도 엔젤시 스타구 윙즈로 7777 세라핌하우스 201호',
    courier: '우체국택배',
    trackingNumber: '7023-1194-5502',
    status: 'delivered',
    statusLabel: '배송 완료',
    estimatedDelivery: '배송 완료 (문 앞 보관)',
    items: [
      {
        name: '스타엔젤문 케이스',
        model: 'iPhone 15 Pro Max',
        optionLabel: '스타엔젤문_핑크엔젤문',
        price: 9500,
        core: 'angel',
      },
    ],
    timeline: [
      { time: '2026.10.31 14:10', location: '성남 판교 집배센터', status: '고객 전달 완료 (문 앞 수령)' },
      { time: '2026.10.31 09:00', location: '성남 판교 집배센터', status: '배달 출발' },
      { time: '2026.10.30 19:20', location: '동서울 Hub', status: '허브터미널 간선하차' },
    ],
    stages: [
      { title: '주문 접수', desc: '결제 완료', date: '10.29 09:30', completed: true, current: false },
      { title: '상품 준비 & 포장', desc: '포장 완료', date: '10.29 15:00', completed: true, current: false },
      { title: '택배사 배송 중', desc: '우체국택배', date: '10.30 19:20', completed: true, current: false },
      { title: '배송 완료', desc: '배송 완료됨', date: '10.31 14:10', completed: true, current: true },
    ],
  },
};

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  isOpen,
  onClose,
  initialOrderId = '',
  initialEmail = '',
  memberProfile = null,
  userEmail = null,
  memberOrders = [],
  sessionOrderItemsByNumber = {},
}) => {
  const isLoggedIn = Boolean(memberProfile || userEmail);
  const activeEmail = memberProfile?.email || userEmail || initialEmail || '';
  const activeMemberDisplayName = memberProfile
    ? `${memberProfile.fullName} (${memberProfile.nickname})`
    : '';

  const [orderId, setOrderId] = useState(initialOrderId);
  const [email, setEmail] = useState(activeEmail);
  const [trackingResult, setTrackingResult] = useState<TrackingResult | null>(null);
  const [searchAttempted, setSearchAttempted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  function buildResultForOrder(searchId: string, searchEmail: string): TrackingResult | null {
    const cleanId = searchId.trim().toUpperCase();
    const resolvedEmail = searchEmail || activeEmail || 'customer@example.com';

    // 1. Check real Firestore-saved member orders first
    const matchedMemberOrder = memberOrders.find(
      (o) => o.orderNumber.toUpperCase() === cleanId
    );
    if (matchedMemberOrder) {
      const sessionItems = sessionOrderItemsByNumber[matchedMemberOrder.orderNumber];
      const coreLabel =
        memberProfile?.favoriteCore === 'dot'
          ? 'DOT-CORE Edition'
          : memberProfile?.favoriteCore === 'angel'
          ? 'ANGELCORE Edition'
          : 'BALLETCORE Edition';

      const mappedItems: TrackingResult['items'] =
        sessionItems && sessionItems.length > 0
          ? sessionItems.map((it) => ({
              name: it.product.koreanName,
              model: it.selectedModel || memberProfile?.preferredDevice || '공용',
              optionLabel:
                [it.selectedColor?.name, it.selectedType].filter(Boolean).join(' · ') ||
                '기본 옵션',
              price: it.unitPrice * it.quantity,
              core: it.product.core,
            }))
          : [
              {
                name: `CORE_CASE 주문 상품 외 ${matchedMemberOrder.itemCount}종`,
                model: memberProfile?.preferredDevice || '등록 기종 기준',
                optionLabel: coreLabel,
                price: matchedMemberOrder.grandTotal,
                core: memberProfile?.favoriteCore || 'ballet',
              },
            ];

      return {
        orderId: matchedMemberOrder.orderNumber,
        orderDate: matchedMemberOrder.createdAtLabel || '최근 주문',
        recipientName:
          activeMemberDisplayName || matchedMemberOrder.customerName || '회원님',
        email: matchedMemberOrder.customerEmail || resolvedEmail,
        destination: matchedMemberOrder.address || '주문서 기재 배송지',
        courier: 'CJ대한통운',
        trackingNumber: `6842-${matchedMemberOrder.orderNumber.slice(-4)}-${String(
          matchedMemberOrder.grandTotal % 9000 + 1000
        )}`,
        status: 'crafting',
        statusLabel: '주문 접수 및 출고 준비 중',
        estimatedDelivery: '영업일 기준 1~2일 내 출고 예정',
        items: mappedItems,
        timeline: [
          {
            time: matchedMemberOrder.createdAtLabel || '현재 시각',
            location: 'CORE_CASE 물류 센터',
            status: '주문 확인 및 친환경 완충 포장 준비 중',
          },
          {
            time: matchedMemberOrder.createdAtLabel || '결제 완료',
            location: '온라인 결제 시스템',
            status: '회원 주문 정상 접수 및 결제 승인 완료',
          },
        ],
        stages: [
          {
            title: '주문 접수',
            desc: '결제 확인 완료',
            date: matchedMemberOrder.createdAtLabel || '완료',
            completed: true,
            current: false,
          },
          {
            title: '상품 준비 & 포장',
            desc: '출고 준비 중',
            date: '진행 중',
            completed: false,
            current: true,
          },
          {
            title: '택배사 배송 중',
            desc: '송장 발행 예정',
            date: '익일 예정',
            completed: false,
            current: false,
          },
          {
            title: '배송 완료',
            desc: '안전 도착',
            date: '-',
            completed: false,
            current: false,
          },
        ],
      };
    }

    // 2. Check sample/mock tracking data and reflect logged-in member info if signed in
    if (MOCK_TRACKING_DATA[cleanId]) {
      const base = MOCK_TRACKING_DATA[cleanId];
      if (!memberProfile && !userEmail) {
        return base;
      }
      return {
        ...base,
        recipientName: activeMemberDisplayName || base.recipientName,
        email: resolvedEmail,
        items: base.items.map((item, idx) =>
          idx === 0 && memberProfile?.preferredDevice
            ? { ...item, model: memberProfile.preferredDevice }
            : item
        ),
      };
    }

    // 3. Dynamic tracking result for newly placed or searched CC- orders
    if (cleanId.startsWith('CC-') || cleanId.length >= 6) {
      const sessionItems = sessionOrderItemsByNumber[cleanId];
      return {
        orderId: cleanId,
        orderDate: '방금 전 접수',
        recipientName:
          activeMemberDisplayName ||
          (resolvedEmail ? resolvedEmail.split('@')[0] : '고객님'),
        email: resolvedEmail,
        destination: '서울특별시 강남구 (주문서 기재 배송지)',
        courier: 'CJ대한통운',
        trackingNumber: `6842-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(
          1000 + Math.random() * 9000
        )}`,
        status: 'crafting',
        statusLabel: '상품 준비 및 출고 대기 중',
        estimatedDelivery: '영업일 기준 1~2일 내 출고 예정',
        items:
          sessionItems && sessionItems.length > 0
            ? sessionItems.map((it) => ({
                name: it.product.koreanName,
                model: it.selectedModel || memberProfile?.preferredDevice || '공용',
                optionLabel:
                  [it.selectedColor?.name, it.selectedType].filter(Boolean).join(' · ') ||
                  '기본 옵션',
                price: it.unitPrice * it.quantity,
                core: it.product.core,
              }))
            : [
                {
                  name: 'CORE_CASE 에스테틱 셀렉션 주문 건',
                  model: memberProfile?.preferredDevice || 'iPhone 17 Pro',
                  optionLabel:
                    memberProfile?.favoriteCore === 'dot'
                      ? 'DOT-CORE Edition'
                      : memberProfile?.favoriteCore === 'angel'
                      ? 'ANGELCORE Edition'
                      : 'BALLETCORE Edition',
                  price: 65000,
                  core: memberProfile?.favoriteCore || 'ballet',
                },
              ],
        timeline: [
          {
            time: '현재 시각',
            location: 'CORE_CASE 물류 센터',
            status: '주문 확인 및 상품 포장 대기',
          },
          {
            time: '방금 전',
            location: '온라인 결제 시스템',
            status: '결제 승인 완료',
          },
        ],
        stages: [
          { title: '주문 접수', desc: '결제 확인 완료', date: '오늘', completed: true, current: false },
          { title: '상품 준비 & 포장', desc: '출고 대기 중', date: '오늘 예정', completed: false, current: true },
          { title: '택배사 배송 중', desc: '송장 발행 준비', date: '익일 예정', completed: false, current: false },
          { title: '배송 완료', desc: '안전 도착', date: '-', completed: false, current: false },
        ],
      };
    }

    return null;
  }

  function handleSearchWithValues(searchId: string, searchEmail: string) {
    setIsLoading(true);
    setSearchAttempted(true);

    setTimeout(() => {
      setIsLoading(false);
      setTrackingResult(buildResultForOrder(searchId, searchEmail));
    }, 300);
  }

  // Sync email & default order whenever auth state or modal open props update
  useEffect(() => {
    const nextEmail = memberProfile?.email || userEmail || initialEmail || '';
    setEmail(nextEmail);
    if (!isLoggedIn && !initialOrderId) {
      setOrderId('');
      setTrackingResult(null);
      setSearchAttempted(false);
    }
  }, [isLoggedIn, memberProfile, userEmail, initialEmail, initialOrderId]);

  useEffect(() => {
    if (!isOpen) return;
    const nextEmail = memberProfile?.email || userEmail || initialEmail || '';
    const targetOrderId =
      initialOrderId ||
      (isLoggedIn && memberOrders.length > 0 ? memberOrders[0].orderNumber : '');
    setEmail(nextEmail);
    if (targetOrderId) {
      setOrderId(targetOrderId);
      handleSearchWithValues(targetOrderId, nextEmail);
    } else {
      setOrderId('');
      setTrackingResult(null);
      setSearchAttempted(false);
    }
  }, [isOpen, isLoggedIn, initialOrderId, initialEmail, memberProfile, userEmail, memberOrders]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    handleSearchWithValues(orderId, email);
  };

  const handleQuickDemo = (sampleId: string) => {
    const targetEmail =
      activeEmail || MOCK_TRACKING_DATA[sampleId]?.email || 'guest@example.com';
    setOrderId(sampleId);
    setEmail(targetEmail);
    handleSearchWithValues(sampleId, targetEmail);
  };

  if (!isOpen) return null;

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
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-pink-500" />
            <h2 className="text-sm font-extrabold text-slate-900">
              주문 배송 상태 조회 (Order Tracking)
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-900/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Linked Member Info Banner OR Guest Lookup Banner */}
          {isLoggedIn ? (
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-pink-50/90 via-purple-50/80 to-sky-50/90 border border-pink-200/70 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-white border border-pink-200 text-pink-600 flex items-center justify-center shrink-0">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-extrabold text-slate-900 truncate">
                    {memberProfile
                      ? `${memberProfile.fullName} (${memberProfile.nickname})님 회원 정보 연동`
                      : '로그인 회원 계정 연동'}
                  </div>
                  <div className="text-[11px] text-slate-600 truncate">
                    {activeEmail}
                    {memberProfile?.preferredDevice
                      ? ` · ${memberProfile.preferredDevice}`
                      : ''}
                  </div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-white border border-pink-200 text-[10px] font-extrabold text-pink-600 shrink-0">
                동기화 중
              </span>
            </div>
          ) : (
            <div className="p-3.5 rounded-2xl bg-white/85 border border-slate-200 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <Package className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-extrabold text-slate-900">
                    비회원 주문 조회
                  </div>
                  <div className="text-[11px] text-slate-500">
                    주문 시 입력한 주문 번호와 주문자 이메일로 배송 상태를 조회할 수 있습니다.
                  </div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-bold text-slate-600 shrink-0">
                비회원
              </span>
            </div>
          )}

          {/* Member Saved Orders Quick Pick */}
          {memberOrders.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-slate-600">
                내 최근 주문 바로 조회 ({memberOrders.length}건):
              </div>
              <div className="flex flex-wrap gap-2">
                {memberOrders.slice(0, 4).map((ord) => (
                  <button
                    key={ord.orderNumber}
                    type="button"
                    onClick={() => handleQuickDemo(ord.orderNumber)}
                    className={`px-3 py-1.5 rounded-xl border text-[11px] font-mono font-bold transition-all ${
                      orderId === ord.orderNumber
                        ? 'bg-pink-50 border-pink-400 text-pink-700 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-pink-300'
                    }`}
                  >
                    {ord.orderNumber} · ₩{ord.grandTotal.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search Query Form */}
          <form onSubmit={handleFormSubmit} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-6">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  주문 번호 (Order ID)
                </label>
                <input
                  type="text"
                  required
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value.toUpperCase())}
                  placeholder="예: CC-202611-8492"
                  className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 uppercase placeholder-slate-400 focus:outline-none focus:border-pink-400 font-mono tracking-wider"
                />
              </div>

              <div className="sm:col-span-6">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  주문자 이메일 (Email)
                </label>
                <input
                  type="email"
                  required={!isLoggedIn}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={activeEmail || 'example@email.com'}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-pink-400"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-slate-900 text-white font-extrabold text-xs uppercase tracking-wider hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
            >
              {isLoading ? (
                <span>배송 정보 조회 중...</span>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>실시간 배송 상태 조회</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Samples */}
          <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-600">
            <span className="font-medium text-slate-500">샘플 조회:</span>
            <button
              type="button"
              onClick={() => handleQuickDemo('CC-202611-8492')}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-pink-400 hover:text-slate-900 transition-colors font-mono"
            >
              CC-202611-8492 (배송 중)
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo('CC-202611-4190')}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-sky-400 hover:text-slate-900 transition-colors font-mono"
            >
              CC-202611-4190 (제작 중)
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo('CC-202611-1024')}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-purple-400 hover:text-slate-900 transition-colors font-mono"
            >
              CC-202611-1024 (배송 완료)
            </button>
          </div>

          {/* Results Display */}
          {trackingResult ? (
            <div className="space-y-6 pt-4 border-t border-slate-900/10">
              
              {/* Order Status Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-50 via-purple-50 to-sky-50 border border-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono font-bold text-slate-900 tracking-wider">
                      {trackingResult.orderId}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-500 font-mono text-[11px]">
                      {trackingResult.orderDate}
                    </span>
                  </div>
                  <div className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                    <span>{trackingResult.statusLabel}</span>
                  </div>
                  <div className="text-xs text-pink-600 font-bold">
                    {trackingResult.estimatedDelivery}
                  </div>
                </div>

                <div className="sm:text-right text-xs text-slate-600 space-y-1 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-900/10">
                  <div>택배사: <strong className="text-slate-900">{trackingResult.courier}</strong></div>
                  <div>송장 번호: <strong className="text-slate-900 font-mono">{trackingResult.trackingNumber}</strong></div>
                </div>
              </div>

              {/* 4-Stage Stepper Progress Tracker */}
              <div className="p-5 rounded-2xl bg-white/85 border border-white shadow-sm">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative">
                  {trackingResult.stages.map((stage, idx) => (
                    <div key={stage.title} className="flex flex-col space-y-1.5 relative">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                            stage.completed
                              ? 'bg-emerald-500 text-white'
                              : stage.current
                              ? 'bg-pink-500 text-white shadow-md shadow-pink-500/30'
                              : 'bg-slate-200 text-slate-500'
                          }`}
                        >
                          {stage.completed ? '✓' : idx + 1}
                        </div>
                        <div className="text-xs font-bold text-slate-900">
                          {stage.title}
                        </div>
                      </div>
                      <div className="text-[11px] text-slate-600 pl-8">
                        {stage.desc}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono pl-8">
                        {stage.date}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Items Summary */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  주문 상품 목록 ({trackingResult.items.length}종)
                </div>
                <div className="space-y-2">
                  {trackingResult.items.map((item, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-white/85 border border-slate-200/80 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-rose-50/70 border border-pink-100 flex items-center justify-center">
                          {item.core === 'dot' ? (
                            <Heart className="w-5 h-5 text-sky-400 fill-sky-400" />
                          ) : item.core === 'angel' ? (
                            <Heart className="w-5 h-5 text-slate-400 fill-white" />
                          ) : item.core === 'ballet' ? (
                            <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
                          ) : (
                            <Sparkles className="w-5 h-5 text-pink-500" />
                          )}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900">{item.name}</div>
                          <div className="text-[11px] text-slate-500">
                            {item.model} · {item.optionLabel}
                          </div>
                        </div>
                      </div>
                      <div className="font-mono font-bold text-slate-900 tabular-nums">
                        ₩{item.price.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detailed Logistics Movement History */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  실시간 화물 이동 경로 로그
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-white/85 p-4 space-y-3">
                  {trackingResult.timeline.map((entry, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between text-xs pb-2 border-b border-slate-900/5 last:border-b-0 last:pb-0"
                    >
                      <div className="space-y-0.5">
                        <div className="font-bold text-slate-900 flex items-center gap-1.5">
                          {idx === 0 && (
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          )}
                          <span>{entry.status}</span>
                        </div>
                        <div className="text-[11px] text-slate-500">{entry.location}</div>
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono tabular-nums">
                        {entry.time}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Destination Address & Support */}
              <div className="p-4 rounded-xl bg-white/85 border border-slate-200/80 text-xs text-slate-600 space-y-1.5">
                <div>
                  배송지: <strong className="text-slate-900">{trackingResult.destination}</strong>
                </div>
                <div>
                  수령인: <strong className="text-slate-900">{trackingResult.recipientName}</strong>
                </div>
                <div className="pt-2 flex items-center justify-between border-t border-slate-900/10 text-[11px]">
                  <span>배송 관련 변동 사항이나 요청사항이 있으신가요?</span>
                  <a
                    href="https://pf.kakao.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-pink-600 hover:text-pink-500 font-bold flex items-center gap-1"
                  >
                    <span>1:1 배송 문의하기</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

            </div>
          ) : searchAttempted ? (
            /* Not Found State */
            <div className="py-12 text-center space-y-3 p-6 rounded-2xl bg-white/85 border border-slate-200">
              <ShieldAlert className="w-10 h-10 text-rose-500 mx-auto" />
              <h3 className="text-base font-bold text-slate-900">
                일치하는 주문 정보를 찾을 수 없습니다
              </h3>
              <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                입력하신 주문 번호(<strong>{orderId}</strong>) 또는 이메일을 다시 한번 확인해 주세요. 갓 주문을 마치셨다면 약 1~2분 후 조회가 가능합니다.
              </p>
              <div className="pt-2 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickDemo('CC-202611-8492')}
                  className="px-4 py-2 rounded-lg bg-slate-900 text-white font-bold text-xs hover:bg-slate-800"
                >
                  샘플 주문 번호로 테스트해보기
                </button>
              </div>
            </div>
          ) : (
            /* Initial Guide State */
            <div className="p-6 rounded-2xl bg-white/80 border border-slate-200 text-xs text-slate-600 space-y-2 text-center">
              <Package className="w-8 h-8 text-slate-400 mx-auto" />
              <div className="font-bold text-slate-900">
                주문 번호와 이메일로 간편하게 배송 상태를 확인하세요
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                주문 완료 시 발송된 주문 확인 문자 또는 이메일에서 'CC-202611-XXXX' 형식의 주문 번호를 확인하실 수 있습니다.
              </p>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-900/10 bg-white/80 backdrop-blur-md flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs font-bold hover:bg-slate-50"
          >
            닫기
          </button>
        </div>

      </div>
    </div>
  );
};
