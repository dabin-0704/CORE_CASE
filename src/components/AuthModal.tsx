import React, { useState, useEffect } from 'react';
import {
  X,
  User as UserIcon,
  Heart,
  ShoppingBag,
  Package,
  Sparkles,
  CheckCircle2,
  LogOut,
  Ticket,
  ShieldCheck,
  Smartphone,
  Edit3,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { DEVICE_MODELS } from '../data/products';
import { MemberOrderSummary, MemberProfile } from '../types';
import type { User } from '../firebase';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'signup' | 'account';
  onClose: () => void;
  user: User | null;
  memberProfile: MemberProfile | null;
  orders: MemberOrderSummary[];
  wishlistCount: number;
  cartCount: number;
  appliedCouponCode: string;
  onGoogleLogin: () => Promise<User>;
  onCompleteSignup: (params: {
    user: User;
    fullName: string;
    nickname: string;
    favoriteCore: 'dot' | 'angel' | 'ballet';
    preferredDevice: string;
    marketingConsent: boolean;
  }) => Promise<void>;
  onUpdateProfile: (params: {
    fullName: string;
    nickname: string;
    favoriteCore: 'dot' | 'angel' | 'ballet';
    preferredDevice: string;
    marketingConsent: boolean;
  }) => Promise<void>;
  onLogout: () => Promise<void>;
  onApplyWelcomeCoupon: () => boolean;
  onTrackOrder: (orderNumber: string, email: string) => void;
}

const CORE_OPTIONS: {
  id: 'dot' | 'angel' | 'ballet';
  label: string;
  sub: string;
  activeClass: string;
}[] = [
  {
    id: 'dot',
    label: 'DOT-CORE',
    sub: '도트 · 픽셀',
    activeClass: 'border-sky-400 bg-sky-50 text-sky-700',
  },
  {
    id: 'angel',
    label: 'ANGELCORE',
    sub: '엔젤 · 윙',
    activeClass: 'border-purple-400 bg-purple-50 text-purple-700',
  },
  {
    id: 'ballet',
    label: 'BALLETCORE',
    sub: '발레 · 리본',
    activeClass: 'border-pink-400 bg-pink-50 text-pink-700',
  },
];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'login',
  onClose,
  user,
  memberProfile,
  orders,
  wishlistCount,
  cartCount,
  appliedCouponCode,
  onGoogleLogin,
  onCompleteSignup,
  onUpdateProfile,
  onLogout,
  onApplyWelcomeCoupon,
  onTrackOrder,
}) => {
  const [tab, setTab] = useState<'login' | 'signup'>(
    initialMode === 'signup' ? 'signup' : 'login'
  );
  const [nickname, setNickname] = useState('');
  const [fullName, setFullName] = useState('');
  const [favoriteCore, setFavoriteCore] = useState<'dot' | 'angel' | 'ballet'>(
    'ballet'
  );
  const [preferredDevice, setPreferredDevice] = useState(
    DEVICE_MODELS[1] || 'iPhone 17 Pro'
  );
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [marketingConsent, setMarketingConsent] = useState(false);

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setErrorMessage('');
    setSuccessMessage('');
    setIsEditingProfile(false);
    if (user && !memberProfile) {
      setTab('signup');
      const fallbackName = user.displayName || '코어멤버';
      setNickname((prev) => prev || fallbackName.slice(0, 20));
      setFullName((prev) => prev || fallbackName.slice(0, 30));
    } else if (memberProfile) {
      setNickname(memberProfile.nickname);
      setFullName(memberProfile.fullName);
      setFavoriteCore(memberProfile.favoriteCore);
      setPreferredDevice(memberProfile.preferredDevice);
      setMarketingConsent(memberProfile.marketingConsent);
    } else {
      setTab(initialMode === 'signup' ? 'signup' : 'login');
    }
  }, [isOpen, initialMode, user, memberProfile]);

  if (!isOpen) return null;

  const handleGoogleLoginClick = async () => {
    setErrorMessage('');
    setIsSubmitting(true);
    try {
      await onGoogleLogin();
    } catch (err) {
      const code =
        typeof err === 'object' && err && 'code' in err
          ? String((err as { code?: string }).code)
          : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setErrorMessage('로그인이 취소되었습니다. 다시 시도해 주세요.');
      } else if (code === 'auth/popup-blocked') {
        setErrorMessage('브라우저 팝업이 차단되었습니다. 팝업 허용 후 다시 시도해 주세요.');
      } else {
        setErrorMessage('Google 로그인 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedNick = nickname.trim();
    const trimmedName = fullName.trim();
    if (!trimmedNick || trimmedNick.length > 40) {
      setErrorMessage('닉네임을 1~40자 이내로 입력해 주세요.');
      return;
    }
    if (!trimmedName || trimmedName.length > 60) {
      setErrorMessage('성함을 1~60자 이내로 입력해 주세요.');
      return;
    }
    if (!agreedTerms) {
      setErrorMessage('필수 이용약관 및 개인정보 처리방침에 동의해 주세요.');
      return;
    }

    setIsSubmitting(true);
    try {
      const activeUser = user ?? (await onGoogleLogin());
      if (!activeUser.email) {
        setErrorMessage('이메일이 확인된 Google 계정만 회원가입이 가능합니다.');
        setIsSubmitting(false);
        return;
      }
      await onCompleteSignup({
        user: activeUser,
        fullName: trimmedName,
        nickname: trimmedNick,
        favoriteCore,
        preferredDevice,
        marketingConsent,
      });
      setSuccessMessage('CORE_CASE 회원가입이 완료되었습니다!');
    } catch (err) {
      const code =
        typeof err === 'object' && err && 'code' in err
          ? String((err as { code?: string }).code)
          : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setErrorMessage('Google 계정 인증이 취소되었습니다.');
      } else if (code === 'auth/popup-blocked') {
        setErrorMessage('팝업 차단을 해제한 뒤 다시 시도해 주세요.');
      } else {
        setErrorMessage('회원가입 처리 중 문제가 발생했습니다. 입력 내용을 확인해 주세요.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const trimmedNick = nickname.trim();
    const trimmedName = fullName.trim();
    if (!trimmedNick || !trimmedName) {
      setErrorMessage('닉네임과 성함을 모두 입력해 주세요.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onUpdateProfile({
        fullName: trimmedName,
        nickname: trimmedNick,
        favoriteCore,
        preferredDevice,
        marketingConsent,
      });
      setIsEditingProfile(false);
      setSuccessMessage('회원 정보가 저장되었습니다.');
    } catch {
      setErrorMessage('회원 정보 수정 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogoutClick = async () => {
    setIsSubmitting(true);
    try {
      await onLogout();
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeCoreMeta =
    CORE_OPTIONS.find((c) => c.id === memberProfile?.favoriteCore) ||
    CORE_OPTIONS[2];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/45 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-gradient-to-br from-rose-50/95 via-white/95 to-sky-50/95 border border-white rounded-3xl overflow-hidden shadow-2xl my-4 sm:my-6 max-h-[92vh] flex flex-col break-keep"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-900/10 bg-white/85 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-sm shrink-0">
              <UserIcon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-black tracking-widest uppercase text-pink-500 font-mono">
                CORE_CASE MEMBERSHIP
              </div>
              <h2 className="text-sm font-extrabold text-slate-900 truncate">
                {user && memberProfile
                  ? `${memberProfile.nickname}님의 마이페이지`
                  : user && !memberProfile
                  ? '회원가입 프로필 마무리'
                  : tab === 'login'
                  ? '회원 로그인'
                  : '신규 회원가입'}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-900/5 transition-colors shrink-0"
            aria-label="창 닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-7 overflow-y-auto space-y-4 sm:space-y-5">
          {/* Status Alerts */}
          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 leading-relaxed break-keep">
              {errorMessage}
            </div>
          )}
          {successMessage && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700 flex items-center gap-2 leading-relaxed break-keep">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* CASE 1: Fully signed-in member account view */}
          {user && memberProfile ? (
            <div className="space-y-5">
              {/* Profile Card */}
              <div className="p-5 rounded-2xl bg-white/90 border border-slate-200/80 shadow-sm space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt={memberProfile.nickname}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-2xl object-cover border border-pink-200 shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 text-pink-600 font-black text-lg flex items-center justify-center shrink-0">
                        {memberProfile.nickname.slice(0, 1)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-base font-black text-slate-900 truncate">
                          {memberProfile.nickname}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md border text-[10px] font-extrabold ${activeCoreMeta.activeClass}`}
                        >
                          {activeCoreMeta.label}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {memberProfile.email}
                      </div>
                      <div className="text-[11px] text-slate-600 flex items-center gap-1 mt-1">
                        <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                        <span>등록 기종: {memberProfile.preferredDevice}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsEditingProfile(!isEditingProfile)}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold flex items-center gap-1 shrink-0 transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{isEditingProfile ? '취소' : '정보 수정'}</span>
                  </button>
                </div>

                {/* Quick Summary Stats */}
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-center">
                  <div className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-100">
                    <div className="text-[10px] text-slate-500 font-semibold flex items-center justify-center gap-1">
                      <Heart className="w-3 h-3 text-pink-500" />
                      <span>위시리스트</span>
                    </div>
                    <div className="text-sm font-black text-slate-900 font-mono mt-0.5">
                      {wishlistCount}개
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-sky-50/70 border border-sky-100">
                    <div className="text-[10px] text-slate-500 font-semibold flex items-center justify-center gap-1">
                      <ShoppingBag className="w-3 h-3 text-sky-500" />
                      <span>쇼핑백</span>
                    </div>
                    <div className="text-sm font-black text-slate-900 font-mono mt-0.5">
                      {cartCount}개
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-purple-50/70 border border-purple-100">
                    <div className="text-[10px] text-slate-500 font-semibold flex items-center justify-center gap-1">
                      <Package className="w-3 h-3 text-purple-500" />
                      <span>주문내역</span>
                    </div>
                    <div className="text-sm font-black text-slate-900 font-mono mt-0.5">
                      {orders.length}건
                    </div>
                  </div>
                </div>
              </div>

              {/* Edit Profile Form */}
              {isEditingProfile && (
                <form
                  onSubmit={handleProfileSave}
                  className="p-5 rounded-2xl bg-white/95 border border-pink-200 space-y-4 shadow-sm"
                >
                  <div className="text-xs font-extrabold text-slate-800">
                    회원 프로필 수정
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        닉네임
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={40}
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        성함 (주문자 기본값)
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={60}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1.5">
                      선호 코어 무드
                    </label>
                    <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                      {CORE_OPTIONS.map((core) => (
                        <button
                          key={core.id}
                          type="button"
                          onClick={() => setFavoriteCore(core.id)}
                          className={`px-1.5 py-2 sm:p-2.5 rounded-xl border text-center transition-all break-keep ${
                            favoriteCore === core.id
                              ? core.activeClass
                              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          <div className="text-[10.5px] sm:text-[11px] font-extrabold whitespace-nowrap">
                            {core.label}
                          </div>
                          <div className="text-[10px] opacity-80 whitespace-nowrap mt-0.5">
                            {core.sub}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      사용 중인 스마트폰 기종
                    </label>
                    <select
                      value={preferredDevice}
                      onChange={(e) => setPreferredDevice(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                    >
                      {DEVICE_MODELS.map((model) => (
                        <option key={model} value={model}>
                          {model}
                        </option>
                      ))}
                    </select>
                  </div>

                  <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer leading-relaxed break-keep">
                    <input
                      type="checkbox"
                      checked={marketingConsent}
                      onChange={(e) => setMarketingConsent(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-pink-500 focus:ring-pink-400 shrink-0"
                    />
                    <span>신상 드롭 및 회원 전용 쿠폰 소식 받기 (선택)</span>
                  </label>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl bg-slate-900 text-white text-xs font-extrabold hover:bg-slate-800 transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? '저장 중...' : '변경 내용 저장하기'}
                  </button>
                </form>
              )}

              {/* Welcome Coupon Benefit */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-pink-50 border border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-white border border-amber-200 text-amber-500 flex items-center justify-center shrink-0">
                    <Ticket className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 break-keep">
                    <div className="text-xs font-extrabold text-slate-900 leading-snug">
                      회원 10% 웰컴 할인 쿠폰 (CORE10)
                    </div>
                    <div className="text-[11px] text-slate-600 leading-snug mt-0.5">
                      쇼핑백 결제 시 전 상품 10% 즉시 할인 적용
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onApplyWelcomeCoupon();
                  }}
                  disabled={appliedCouponCode === 'CORE10'}
                  className={`w-full sm:w-auto px-3.5 py-2 rounded-xl text-[11px] font-extrabold whitespace-nowrap shrink-0 transition-all ${
                    appliedCouponCode === 'CORE10'
                      ? 'bg-emerald-100 text-emerald-700 cursor-default'
                      : 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm'
                  }`}
                >
                  {appliedCouponCode === 'CORE10' ? '적용 완료' : '쿠폰 적용'}
                </button>
              </div>

              {/* Member Orders History */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">
                    최근 주문 내역
                  </h3>
                  <span className="text-[11px] text-slate-500">
                    계정 연동 저장
                  </span>
                </div>

                {orders.length === 0 ? (
                  <div className="p-5 rounded-2xl bg-white/75 border border-slate-200/80 text-center text-xs text-slate-500">
                    아직 저장된 주문 내역이 없습니다. 마음에 드는 코어 케이스를 담아보세요!
                  </div>
                ) : (
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {orders.map((order) => (
                      <div
                        key={order.orderNumber}
                        className="p-3.5 rounded-2xl bg-white/90 border border-slate-200 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-extrabold text-slate-900">
                              {order.orderNumber}
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                              주문완료
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">
                            {order.createdAtLabel} · {order.itemCount}종 ·{' '}
                            <span className="font-mono font-bold text-slate-800">
                              ₩{order.grandTotal.toLocaleString()}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            onTrackOrder(order.orderNumber, order.customerEmail);
                            onClose();
                          }}
                          className="px-3 py-1.5 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-600 text-[11px] font-bold whitespace-nowrap shrink-0 flex items-center gap-1 transition-colors"
                        >
                          <span>배송조회</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogoutClick}
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>로그아웃</span>
              </button>
            </div>
          ) : (
            /* CASE 2: Login / Signup Tabs (or profile completion for new Google user) */
            <div className="space-y-5">
              {/* Tab Switcher (hide when user already signed in via Google and just finishing profile) */}
              {!user && (
                <div className="grid grid-cols-2 p-1 rounded-2xl bg-slate-100/90 border border-slate-200/70">
                  <button
                    type="button"
                    onClick={() => {
                      setTab('login');
                      setErrorMessage('');
                    }}
                    className={`py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                      tab === 'login'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    로그인
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTab('signup');
                      setErrorMessage('');
                    }}
                    className={`py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                      tab === 'signup'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    회원가입
                  </button>
                </div>
              )}

              {tab === 'login' && !user ? (
                /* Login View */
                <div className="space-y-4 sm:space-y-5">
                  <div className="p-4 sm:p-5 rounded-2xl bg-white/90 border border-slate-200/80 space-y-3 text-center break-keep">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-sky-100 via-purple-100 to-pink-100 flex items-center justify-center mx-auto shadow-sm">
                      <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-pink-500" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                        <span className="block sm:inline">CORE_CASE에 다시 오신 걸</span>{' '}
                        <span className="block sm:inline">환영해요!</span>
                      </h3>
                      <p className="text-[11.5px] sm:text-xs text-slate-600 leading-relaxed">
                        <span className="block sm:inline">
                          로그인하면 위시리스트·쇼핑백·주문 내역이
                        </span>{' '}
                        <span className="block sm:inline">
                          계정에 안전하게 동기화됩니다.
                        </span>
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 sm:gap-2 pt-2 text-[10.5px] sm:text-[11px] text-slate-700 font-semibold leading-snug">
                      <div className="px-1.5 py-2 sm:p-2.5 rounded-xl bg-sky-50/70 border border-sky-100">
                        <span className="block sm:inline">쇼핑백</span>{' '}
                        <span className="block sm:inline">동기화</span>
                      </div>
                      <div className="px-1.5 py-2 sm:p-2.5 rounded-xl bg-purple-50/70 border border-purple-100">
                        <span className="block sm:inline">주문 내역</span>{' '}
                        <span className="block sm:inline">저장</span>
                      </div>
                      <div className="px-1.5 py-2 sm:p-2.5 rounded-xl bg-pink-50/70 border border-pink-100">
                        <span className="block sm:inline">10% 웰컴</span>{' '}
                        <span className="block sm:inline">쿠폰</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleGoogleLoginClick}
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs tracking-wide flex items-center justify-center gap-2.5 shadow-lg transition-all disabled:opacity-60 whitespace-nowrap"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 text-pink-300" />
                    )}
                    <span>
                      {isSubmitting ? '로그인 연결 중...' : 'Google 계정으로 로그인'}
                    </span>
                  </button>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 text-center text-xs text-slate-500 break-keep">
                    <span>아직 회원이 아니신가요?</span>
                    <button
                      type="button"
                      onClick={() => setTab('signup')}
                      className="font-extrabold text-pink-600 hover:text-pink-500 underline underline-offset-4 whitespace-nowrap"
                    >
                      10초 만에 회원가입하기
                    </button>
                  </div>
                </div>
              ) : (
                /* Sign-Up Form (or New Google User Profile Completion) */
                <form onSubmit={handleSignupSubmit} className="space-y-4 break-keep">
                  {user && !memberProfile && (
                    <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200 text-xs text-sky-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-extrabold leading-snug break-all sm:break-normal">
                          Google 계정 인증 완료 ({user.email})
                        </div>
                        <div className="text-[11px] text-sky-700 leading-snug mt-0.5">
                          아래 회원 정보를 입력하시면 가입이 완료됩니다.
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleLogoutClick}
                        className="text-[11px] font-bold text-sky-700 underline shrink-0 self-start sm:self-center whitespace-nowrap"
                      >
                        다른 계정
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        닉네임 *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={40}
                        placeholder="예: 리본소피아"
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        성함 *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={60}
                        placeholder="예: 김소피아"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1.5">
                      가장 좋아하는 코어 무드 *
                    </label>
                    <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                      {CORE_OPTIONS.map((core) => (
                        <button
                          key={core.id}
                          type="button"
                          onClick={() => setFavoriteCore(core.id)}
                          className={`px-1.5 py-2.5 sm:p-2.5 rounded-xl border text-center transition-all break-keep ${
                            favoriteCore === core.id
                              ? core.activeClass + ' shadow-sm'
                              : 'border-slate-200 bg-white/85 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          <div className="text-[10.5px] sm:text-[11px] font-extrabold whitespace-nowrap">
                            {core.label}
                          </div>
                          <div className="text-[10px] opacity-80 mt-0.5 whitespace-nowrap">
                            {core.sub}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      내 스마트폰 기종 *
                    </label>
                    <select
                      value={preferredDevice}
                      onChange={(e) => setPreferredDevice(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                    >
                      {DEVICE_MODELS.map((model) => (
                        <option key={model} value={model}>
                          {model}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white/80 border border-slate-200 space-y-2.5 text-[11.5px] sm:text-xs leading-relaxed break-keep">
                    <label className="flex items-start gap-2 text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreedTerms}
                        onChange={(e) => setAgreedTerms(e.target.checked)}
                        className="mt-1 rounded border-slate-300 text-pink-500 focus:ring-pink-400 shrink-0"
                      />
                      <span>
                        <strong className="text-pink-600">[필수]</strong> CORE_CASE 회원 이용약관 및{' '}
                        <span className="inline-block">개인정보 수집·이용에 동의합니다.</span>
                      </span>
                    </label>
                    <label className="flex items-start gap-2 text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={marketingConsent}
                        onChange={(e) => setMarketingConsent(e.target.checked)}
                        className="mt-1 rounded border-slate-300 text-pink-500 focus:ring-pink-400 shrink-0"
                      />
                      <span>
                        [선택] 신상품 드롭, 한정판 입고 및{' '}
                        <span className="inline-block">10% 웰컴 쿠폰 안내 수신 동의</span>
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs tracking-wide flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-60 whitespace-nowrap"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-pink-300" />
                    )}
                    <span>
                      {isSubmitting
                        ? '가입 처리 중...'
                        : user
                        ? '회원정보 저장하고 가입 완료'
                        : 'Google 계정 연동으로 회원가입'}
                    </span>
                  </button>

                  {!user && (
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 text-center text-xs text-slate-500 break-keep">
                      <span>이미 계정이 있으신가요?</span>
                      <button
                        type="button"
                        onClick={() => setTab('login')}
                        className="font-extrabold text-slate-900 hover:text-pink-600 underline underline-offset-4 whitespace-nowrap"
                      >
                        로그인하기
                      </button>
                    </div>
                  )}
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
