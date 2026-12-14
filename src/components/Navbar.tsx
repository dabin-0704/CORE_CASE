import React, { useMemo } from 'react';
import { ShoppingBag, Heart, Search, X, Truck, ArrowRight, User as UserIcon } from 'lucide-react';
import { CoreType, MemberProfile, Product } from '../types';
import type { User } from '../firebase';
import { matchesProductSearch } from '../utils/productSearch';

interface NavbarProps {
  activeCore: CoreType;
  onSelectCore: (core: CoreType) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenOrderTracking: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  isSearchOpen: boolean;
  onToggleSearch: () => void;
  onNavigateSection: (sectionId: string) => void;
  products: Product[];
  onOpenProductDetail: (product: Product) => void;
  user: User | null;
  memberProfile: MemberProfile | null;
  onOpenAuth: (mode?: 'login' | 'signup' | 'account') => void;
}

const POPULAR_SEARCH_KEYWORDS = [
  '도트코어',
  '엔젤코어',
  '발레코어',
  '맥세이프',
  '에어팟',
  '리본',
  '스트랩',
];

export const Navbar: React.FC<NavbarProps> = ({
  activeCore,
  onSelectCore,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenOrderTracking,
  searchQuery,
  onSearchChange,
  isSearchOpen,
  onToggleSearch,
  onNavigateSection,
  products,
  onOpenProductDetail,
  user,
  memberProfile,
  onOpenAuth,
}) => {
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return products.filter((p) => matchesProductSearch(p, searchQuery));
  }, [products, searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSelectCore('all');
    onNavigateSection('catalog');
  };

  const handleQuickKeyword = (keyword: string) => {
    onSearchChange(keyword);
    onSelectCore('all');
  };
  return (
    <>
      {/* 1. Top Announcement Marquee Bar */}
      <div className="bg-gradient-to-r from-rose-100/90 via-purple-100/90 to-sky-100/90 border-b border-white/80 text-[11px] sm:text-xs py-1.5 sm:py-2 overflow-hidden whitespace-nowrap z-50 relative">
        <div className="animate-marquee items-center font-semibold text-slate-700 tracking-wider">
          <span className="mx-6">✨ 3만원 이상 구매 시 무료 배송 & 친환경 패키징</span>
          <span className="text-sky-700 mx-6 inline-flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-sky-400 fill-sky-400 shrink-0" />
            <span>DOT-CORE: PASTEL POLKA DOTS & STITCH CHARM</span>
          </span>
          <span className="text-purple-700 mx-6 inline-flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-slate-400 fill-white shrink-0" />
            <span>ANGELCORE: DREAMY ANGEL WINGS & STARRY AURA</span>
          </span>
          <span className="text-pink-700 mx-6 inline-flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 shrink-0" />
            <span>BALLETCORE: LOVELY RIBBONS, CHECK & PEARL GLOW</span>
          </span>
          <span className="text-amber-700 mx-6">🎟️ 신규 10% 웰컴 쿠폰: [CORE10]</span>
          <span className="mx-6">✨ 3만원 이상 구매 시 무료 배송 & 친환경 패키징</span>
          <span className="text-sky-700 mx-6 inline-flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-sky-400 fill-sky-400 shrink-0" />
            <span>DOT-CORE: PASTEL POLKA DOTS & STITCH CHARM</span>
          </span>
          <span className="text-purple-700 mx-6 inline-flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-slate-400 fill-white shrink-0" />
            <span>ANGELCORE: DREAMY ANGEL WINGS & STARRY AURA</span>
          </span>
          <span className="text-pink-700 mx-6 inline-flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 shrink-0" />
            <span>BALLETCORE: LOVELY RIBBONS, CHECK & PEARL GLOW</span>
          </span>
        </div>
      </div>

      {/* 2. Top Bar Contract: Zone 1 (Wordmark) — Zone 2 (Nav links) — Zone 3 (Action buttons) */}
      <header className="sticky top-0 z-40 bg-white/75 backdrop-blur-xl border-b border-slate-900/10 shadow-sm transition-colors">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-20 flex items-center justify-between gap-3 sm:gap-8">
          
          {/* Zone 1: Single text element Brand Wordmark */}
          <button
            onClick={() => {
              onSelectCore('all');
              onNavigateSection('catalog');
            }}
            className="flex items-center gap-2 sm:gap-2.5 text-left group whitespace-nowrap shrink-0"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-900 text-white font-black flex items-center justify-center text-base sm:text-lg tracking-tighter shadow-md group-hover:scale-105 transition-transform">
              C
            </div>
            <span className="font-extrabold text-base sm:text-xl tracking-wider text-slate-900">
              CORE<span className="text-pink-500 group-hover:text-sky-500 transition-colors">_CASE</span>
            </span>
          </button>

          {/* Zone 2: Concise Nav Links (Single-line, whitespace-nowrap shrink-0) */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-bold tracking-wider text-slate-600">
            <button
              onClick={() => {
                onSelectCore('all');
                onNavigateSection('catalog');
              }}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${
                activeCore === 'all' ? 'border-slate-900 text-slate-900' : 'border-transparent'
              }`}
            >
              ALL CORES
            </button>
            <button
              onClick={() => {
                onSelectCore('dot');
                onNavigateSection('catalog');
              }}
              className={`hover:text-sky-600 transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 flex items-center gap-1.5 ${
                activeCore === 'dot' ? 'border-sky-500 text-sky-700' : 'border-transparent'
              }`}
            >
              <Heart className="w-3.5 h-3.5 text-sky-400 fill-sky-400 shrink-0" />
              <span>DOT-CORE</span>
            </button>
            <button
              onClick={() => {
                onSelectCore('angel');
                onNavigateSection('catalog');
              }}
              className={`hover:text-purple-600 transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 flex items-center gap-1.5 ${
                activeCore === 'angel' ? 'border-purple-500 text-purple-700' : 'border-transparent'
              }`}
            >
              <Heart className="w-3.5 h-3.5 text-slate-400 fill-white shrink-0" />
              <span>ANGELCORE</span>
            </button>
            <button
              onClick={() => {
                onSelectCore('ballet');
                onNavigateSection('catalog');
              }}
              className={`hover:text-pink-600 transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 flex items-center gap-1.5 ${
                activeCore === 'ballet' ? 'border-pink-500 text-pink-600' : 'border-transparent'
              }`}
            >
              <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400 shrink-0" />
              <span>BALLETCORE</span>
            </button>
            <button
              onClick={() => onNavigateSection('craftsmanship')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 border-transparent"
            >
              TECH SPECS
            </button>
            <button
              onClick={() => onNavigateSection('faq')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 border-transparent"
            >
              FAQ
            </button>
            <button
              onClick={() => onNavigateSection('credit')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 border-transparent"
            >
              CREDIT
            </button>
          </nav>

          {/* Zone 3: Actions (Track Order, Search, Wishlist, Account, Bag) */}
          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
            {/* Order Tracking Button */}
            <button
              onClick={onOpenOrderTracking}
              className="p-1.5 sm:p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-900/5 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-semibold"
              title="배송 조회 (Order Tracking)"
              aria-label="배송 조회"
            >
              <Truck className="w-4 h-4 text-slate-600" />
              <span className="hidden xl:inline text-[11px]">배송조회</span>
            </button>

            {/* Search Trigger */}
            <button
              onClick={onToggleSearch}
              className={`p-1.5 sm:p-2.5 rounded-xl transition-all ${
                isSearchOpen
                  ? 'bg-slate-900/10 text-slate-900'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-900/5'
              }`}
              title="검색"
              aria-label="상품 검색"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Wishlist Trigger */}
            <button
              onClick={onOpenWishlist}
              className="relative p-1.5 sm:p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-900/5 rounded-xl transition-colors"
              title="위시리스트"
              aria-label="위시리스트 보기"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute top-0.5 right-0.5 sm:top-1.5 sm:right-1.5 w-4 h-4 rounded-full bg-pink-500 text-white font-mono text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Member Auth / Account Trigger */}
            <button
              onClick={() =>
                onOpenAuth(user ? (memberProfile ? 'account' : 'signup') : 'login')
              }
              className={`relative p-1.5 sm:px-3 sm:py-2 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-bold whitespace-nowrap ${
                user
                  ? 'bg-pink-50/90 text-pink-700 border border-pink-200 hover:bg-pink-100/80'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-900/5 border border-slate-200/80 bg-white/80'
              }`}
              title={user ? `${memberProfile?.nickname || '회원'} 마이페이지` : '로그인 / 회원가입'}
              aria-label={user ? '마이페이지 열기' : '로그인 및 회원가입'}
            >
              <UserIcon className="w-4 h-4 shrink-0" />
              <span className="hidden md:inline max-w-[84px] truncate text-[11px]">
                {user
                  ? memberProfile?.nickname || '가입 마무리'
                  : '로그인 / 가입'}
              </span>
            </button>

            {/* Shopping Bag Trigger (Primary Action in Top Bar) */}
            <button
              onClick={onOpenCart}
              className="relative px-2 sm:px-3.5 py-2 sm:py-2.5 rounded-xl bg-slate-900 text-white font-extrabold text-xs tracking-wider flex items-center gap-1.5 sm:gap-2 hover:bg-slate-800 transition-all shadow-md"
              aria-label="장바구니 열기"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">BAG</span>
              <span className="px-1.5 py-0.5 rounded-full bg-pink-500 text-white font-mono text-[10px]">
                {cartCount}
              </span>
            </button>
          </div>

        </div>

        {/* Collapsible Search Bar Layer */}
        {isSearchOpen && (
          <div className="border-t border-slate-900/10 bg-white/95 backdrop-blur-xl py-4 px-4 sm:px-8 shadow-lg">
            <div className="max-w-4xl mx-auto space-y-3">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 focus-within:border-pink-400 rounded-xl px-3.5 py-2 transition-colors"
              >
                <Search className="w-4 h-4 text-slate-500 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    if (activeCore !== 'all') {
                      onSelectCore('all');
                    }
                  }}
                  placeholder="상품명, 도트/엔젤/발레코어, 에어팟, 맥세이프, 출처 스토어 검색..."
                  className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="text-slate-400 hover:text-slate-900 p-1"
                    aria-label="검색어 지우기"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-extrabold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  검색
                </button>
              </form>

              {/* Quick Keywords */}
              {!searchQuery.trim() ? (
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="text-[11px] font-bold text-slate-500 mr-1">
                    추천 검색어:
                  </span>
                  {POPULAR_SEARCH_KEYWORDS.map((keyword) => {
                    const kwHover =
                      keyword === '도트코어'
                        ? 'hover:border-sky-300 hover:text-sky-600'
                        : keyword === '엔젤코어'
                        ? 'hover:border-purple-300 hover:text-purple-600'
                        : 'hover:border-pink-300 hover:text-pink-600';
                    return (
                      <button
                        key={keyword}
                        type="button"
                        onClick={() => handleQuickKeyword(keyword)}
                        className={`px-2.5 py-1 rounded-lg bg-white border border-slate-200 ${kwHover} text-[11px] font-semibold text-slate-700 transition-colors`}
                      >
                        {keyword}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>
                      "<strong className="text-slate-900">{searchQuery}</strong>" 검색 결과{' '}
                      <strong className="text-pink-600 font-mono">
                        {searchResults.length}건
                      </strong>
                    </span>
                    {searchResults.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          onNavigateSection('catalog');
                          onToggleSearch();
                        }}
                        className="text-xs font-extrabold text-slate-900 hover:text-pink-600 inline-flex items-center gap-1 transition-colors"
                      >
                        <span>전체 상품 목록에서 보기</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {searchResults.length === 0 ? (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
                      일치하는 상품이 없습니다. 다른 키워드(예: 도트, 엔젤, 리본, 맥세이프, 에어팟)로 검색해 보세요.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-64 overflow-y-auto pr-1">
                      {searchResults.slice(0, 6).map((item) => {
                        const resultHover = {
                          dot: {
                            border: 'hover:border-sky-300',
                            title: 'group-hover:text-sky-600',
                            price: 'text-sky-600',
                          },
                          angel: {
                            border: 'hover:border-purple-300',
                            title: 'group-hover:text-purple-600',
                            price: 'text-purple-600',
                          },
                          ballet: {
                            border: 'hover:border-pink-300',
                            title: 'group-hover:text-pink-600',
                            price: 'text-pink-600',
                          },
                        }[item.core];
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              onOpenProductDetail(item);
                              onToggleSearch();
                            }}
                            className={`group p-2.5 rounded-xl bg-white border border-slate-200/80 ${resultHover.border} hover:shadow-sm flex items-center gap-3 text-left transition-all`}
                          >
                            <div className="w-11 h-11 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden p-1 shrink-0">
                              {item.imageUrl ? (
                                <img
                                  src={item.imageUrl}
                                  alt={item.koreanName}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-contain"
                                />
                              ) : (
                                <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className={`text-xs font-bold text-slate-900 ${resultHover.title} transition-colors truncate`}>
                                {item.koreanName}
                              </div>
                              <div className="text-[10px] text-slate-500 truncate">
                                {item.source || item.core.toUpperCase()}
                              </div>
                              <div className={`text-[11px] font-mono font-extrabold ${resultHover.price} tabular-nums mt-0.5`}>
                                ₩{item.price.toLocaleString()}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
};
