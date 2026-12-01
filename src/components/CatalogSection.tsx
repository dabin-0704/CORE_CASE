import React, { useState, useMemo } from 'react';
import {
  Heart,
  Eye,
  ShoppingBag,
  SlidersHorizontal,
  Check,
  MessageSquareText,
  Search,
  X,
} from 'lucide-react';
import { Product, CoreType, CategoryType } from '../types';
import { AccessoryVisual } from './AccessoryVisual';
import { matchesProductSearch } from '../utils/productSearch';

interface CatalogSectionProps {
  products: Product[];
  activeCore: CoreType;
  onSelectCore: (core: CoreType) => void;
  onOpenProductDetail: (product: Product) => void;
  onOpenProductReviews: (product: Product) => void;
  onQuickAddToCart: (product: Product) => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  reviewStats?: Record<string, { count: number; rating: string }>;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  activeCore,
  onSelectCore,
  onOpenProductDetail,
  onOpenProductReviews,
  onQuickAddToCart,
  wishlistIds,
  onToggleWishlist,
  searchQuery,
  onSearchChange,
  reviewStats,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [quickAddedId, setQuickAddedId] = useState<string | null>(null);

  // Filter and Sort logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((item) => {
        // Core filter
        if (activeCore !== 'all' && item.core !== activeCore) return false;
        // Category filter
        if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
        // Search query
        if (!matchesProductSearch(item, searchQuery)) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return b.badge === 'NEW DROP' ? 1 : -1;
        }
        if (sortBy === 'price-asc') {
          return a.price - b.price;
        }
        if (sortBy === 'price-desc') {
          return b.price - a.price;
        }
        if (sortBy === 'rating') {
          return b.rating - a.rating;
        }
        // Featured (default): bestsellers first
        if (a.badge === 'BESTSELLER' && b.badge !== 'BESTSELLER') return -1;
        if (b.badge === 'BESTSELLER' && a.badge !== 'BESTSELLER') return 1;
        return 0;
      });
  }, [products, activeCore, selectedCategory, sortBy, searchQuery]);

  const handleQuickAdd = (p: Product) => {
    onQuickAddToCart(p);
    setQuickAddedId(p.id);
    setTimeout(() => {
      setQuickAddedId(null);
    }, 1500);
  };

  return (
    <section id="catalog" className="py-10 sm:py-20 bg-white/20 border-b border-slate-900/10 relative">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        
        {/* Section Header: Natural editorial title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-10 pb-4 sm:pb-6 border-b border-slate-900/10">
          <div>
            <div className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">
              Curated Ready-Made Collection
            </div>
            <h2 className="text-xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              디자인 완제 폰케이스 & 액세서리
            </h2>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-10">
          
          {/* Row 1: Category Filter Tabs (Functional segmented buttons) */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
            {/* Row 1: Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 p-1 bg-white/75 backdrop-blur-md rounded-xl border border-white shadow-sm w-full lg:w-auto">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === 'all'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                전체 상품 ({products.length})
              </button>
              <button
                onClick={() => setSelectedCategory('cases')}
                className={`px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === 'cases'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                폰케이스
              </button>
              <button
                onClick={() => setSelectedCategory('straps')}
                className={`px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === 'straps'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                스트랩 & 이어폰
              </button>
              <button
                onClick={() => setSelectedCategory('airpods')}
                className={`px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === 'airpods'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                에어팟 케이스
              </button>
              <button
                onClick={() => setSelectedCategory('magsafe')}
                className={`px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === 'magsafe'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                맥세이프 지갑/그립
              </button>
            </div>

            {/* Inline Search + Sort Selector */}
            <div className="flex items-center gap-2 sm:gap-2.5 w-full lg:w-auto">
              <div className="relative flex-1 sm:flex-initial sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    if (activeCore !== 'all') {
                      onSelectCore('all');
                    }
                  }}
                  placeholder="상품명, 코어, 키워드 검색..."
                  className="w-full bg-white/85 border border-white rounded-xl pl-8 pr-7 py-1.5 sm:py-2 text-[11px] sm:text-xs font-medium text-slate-800 placeholder-slate-400 shadow-sm focus:outline-none focus:border-pink-300"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-800"
                    aria-label="검색어 지우기"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-white/85 border border-white rounded-xl px-2.5 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-slate-800 shadow-sm focus:outline-none focus:border-pink-300 shrink-0"
              >
                <option value="featured">추천순 (베스트)</option>
                <option value="newest">신상품순</option>
                <option value="rating">평점 높은순</option>
                <option value="price-asc">가격 낮은순</option>
                <option value="price-desc">가격 높은순</option>
              </select>
            </div>
          </div>

          {/* Active Search & Core indicator strip */}
          {(searchQuery || activeCore !== 'all') && (
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-slate-600 pt-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>
                {activeCore !== 'all' && `[${activeCore.toUpperCase()} CORE] `}
                {searchQuery && `"${searchQuery}" 검색 결과 `}
                총 {filteredProducts.length}개의 상품
              </span>
              <button
                onClick={() => {
                  onSelectCore('all');
                  setSelectedCategory('all');
                  onSearchChange('');
                }}
                className="text-slate-900 hover:underline font-bold ml-1"
              >
                필터 초기화
              </button>
            </div>
          )}

        </div>

        {/* Product Grid (2-column mobile / 2-column tablet / 3-4 column desktop) */}
        {filteredProducts.length === 0 ? (
          <div className="py-14 sm:py-24 text-center glass-panel rounded-2xl sm:rounded-3xl border border-white p-6 sm:p-8">
            <div className="text-3xl sm:text-4xl mb-2 sm:mb-3">🔍</div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">조건에 맞는 상품이 없습니다</h3>
            <p className="text-[11px] sm:text-xs text-slate-600 mb-5 sm:mb-6">
              다른 코어나 카테고리, 검색어를 선택해보세요.
            </p>
            <button
              onClick={() => {
                onSelectCore('all');
                setSelectedCategory('all');
                onSearchChange('');
              }}
              className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-slate-900 text-white font-extrabold text-[11px] sm:text-xs"
            >
              전체 상품 목록으로 돌아가기
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-6">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              const coreAccent = {
                dot: '#38bdf8',
                angel: '#ffffff',
                ballet: '#f472b6',
              }[product.core];
              const coreHover = {
                dot: {
                  cardBorder: 'hover:border-sky-300',
                  titleText: 'group-hover:text-sky-500 hover:text-sky-500',
                  reviewBtn: 'hover:text-sky-600 hover:border-sky-200',
                },
                angel: {
                  cardBorder: 'hover:border-purple-300',
                  titleText: 'group-hover:text-purple-600 hover:text-purple-600',
                  reviewBtn: 'hover:text-purple-600 hover:border-purple-200',
                },
                ballet: {
                  cardBorder: 'hover:border-pink-300',
                  titleText: 'group-hover:text-pink-600 hover:text-pink-600',
                  reviewBtn: 'hover:text-pink-600 hover:border-pink-200',
                },
              }[product.core];

              return (
                <div
                  key={product.id}
                  className={`group relative glass-panel rounded-xl sm:rounded-2xl border border-white/90 ${coreHover.cardBorder} transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1 hover:shadow-xl`}
                >
                  {/* Top Overlay Badges */}
                  <div className="absolute top-2 left-2 right-2 sm:top-3 sm:left-3 sm:right-3 z-30 flex items-center justify-between pointer-events-none">
                    {/* Subtle status tag */}
                    {product.badge ? (
                      <span className="text-[8.5px] sm:text-[10px] font-black tracking-wider sm:tracking-widest uppercase px-1.5 py-0.5 sm:px-2 rounded-md bg-slate-900/85 text-white shadow-sm backdrop-blur-sm">
                        {product.badge}
                      </span>
                    ) : (
                      <span />
                    )}

                    {/* Wishlist Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product);
                      }}
                      className="pointer-events-auto w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-pink-500 hover:scale-110 transition-transform shadow-sm"
                      title={isWishlisted ? '위시리스트 해제' : '위시리스트 담기'}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                          isWishlisted
                            ? 'fill-pink-500 text-pink-500'
                            : 'text-slate-400'
                        }`}
                      />
                    </button>
                  </div>

                  {/* 1. Visual Presentation Stage */}
                  <div
                    onClick={() => onOpenProductDetail(product)}
                    className={`relative cursor-pointer h-[168px] sm:h-[320px] ${
                      product.imageUrl
                        ? 'bg-white'
                        : 'bg-gradient-to-b from-rose-50/90 via-purple-50/80 to-sky-50/90'
                    } flex items-center justify-center p-2.5 sm:p-5 overflow-hidden border-b border-slate-100 transition-colors`}
                  >
                    {product.imageUrl ? (
                      <div className="relative w-full h-full flex items-center justify-center group-hover:scale-[1.04] transition-transform duration-500">
                        <img
                          src={product.imageUrl}
                          alt={product.koreanName}
                          referrerPolicy="no-referrer"
                          className="h-[140px] sm:h-[275px] w-auto max-w-full object-contain"
                        />
                      </div>
                    ) : (
                      <AccessoryVisual
                        category={product.category}
                        patternType={product.visualStyle.patternType}
                        accentColor={product.visualStyle.accentColor}
                        bgGradient={product.visualStyle.bgGradient}
                        size="md"
                      />
                    )}

                    {/* Quick View Hover Peek Button (Desktop) */}
                    <div className="hidden sm:flex absolute inset-x-4 bottom-3 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-1 group-hover:translate-y-0 gap-2 z-30">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenProductDetail(product);
                        }}
                        className="flex-1 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 font-extrabold text-[11px] flex items-center justify-center gap-1.5 shadow-xl transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>상세 디자인 & 기종 맞춤</span>
                      </button>
                    </div>
                  </div>

                  {/* 2. Metadata & Pricing Section */}
                  <div className="p-2.5 sm:p-4 flex flex-col justify-between flex-1">
                    <div>
                      {/* Clean Unboxed Metadata */}
                      <div className="flex items-center gap-1 sm:gap-1.5 text-[9.5px] sm:text-[11px] text-slate-500 font-medium mb-1 flex-wrap">
                        <span
                          className="font-bold uppercase tracking-wider"
                          style={{
                            color: coreAccent,
                            textShadow:
                              product.core === 'angel'
                                ? '0 0 2px rgba(71, 85, 105, 0.85), 0 1px 2px rgba(15, 23, 42, 0.4)'
                                : '0 1px 1px rgba(15, 23, 42, 0.14)',
                          }}
                        >
                          {product.core.toUpperCase()}
                        </span>
                        <span className="hidden sm:inline" aria-hidden="true">·</span>
                        <span className="hidden sm:inline uppercase">{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenProductReviews(product);
                          }}
                          className="text-amber-500 font-mono font-bold hover:underline cursor-pointer"
                          title="상품 리뷰 보기"
                        >
                          ★ {reviewStats?.[product.id]?.rating ?? product.rating} (
                          {reviewStats?.[product.id]?.count ?? product.reviewCount})
                        </button>
                      </div>

                      {/* Product Name */}
                      <h3
                        onClick={() => onOpenProductDetail(product)}
                        className={`text-xs sm:text-sm font-bold text-slate-900 tracking-tight cursor-pointer ${coreHover.titleText} transition-colors line-clamp-1`}
                      >
                        {product.koreanName}
                      </h3>
                      <div className="text-[10px] sm:text-[11px] text-slate-500 font-mono line-clamp-1">
                        {product.name}
                      </div>
                      {product.source ? (
                        <div className="text-[10px] sm:text-[11px] text-slate-600 font-medium mt-0.5 sm:mt-1 mb-1.5 sm:mb-2 truncate">
                          출처: {product.source}
                        </div>
                      ) : (
                        <div className="mb-2 sm:mb-3" />
                      )}
                    </div>

                    {/* Bottom Pricing & Quick Action */}
                    <div className="pt-2 sm:pt-3 border-t border-slate-900/10 flex items-center justify-between gap-1 sm:gap-2">
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-1 sm:gap-2 flex-wrap">
                          <span className="text-xs sm:text-base font-extrabold text-slate-900 font-mono tabular-nums">
                            ₩{product.price.toLocaleString()}
                          </span>
                          {product.originalPrice && (
                            <span className="hidden sm:inline text-xs text-slate-400 line-through font-mono tabular-nums">
                              ₩{product.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>
                        <div className="text-[9px] sm:text-[10px] text-slate-500 truncate">
                          {product.category === 'cases' ? '기종 맞춤 제작' : '단품 완제'}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenProductReviews(product);
                          }}
                          className={`px-1.5 py-1.5 sm:px-2.5 sm:py-2 rounded-lg sm:rounded-xl border border-slate-200 bg-white/80 hover:bg-white text-slate-700 ${coreHover.reviewBtn} text-[10px] sm:text-[11px] font-bold flex items-center gap-0.5 sm:gap-1 shadow-sm transition-colors`}
                          title="옵션별 리뷰 보기"
                        >
                          <MessageSquareText className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          <span>리뷰 {reviewStats?.[product.id]?.count ?? product.reviewCount}</span>
                        </button>

                        {/* Quick Add Button */}
                        <button
                          onClick={() => handleQuickAdd(product)}
                          className={`p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl border transition-all ${
                            quickAddedId === product.id
                              ? 'bg-emerald-500 text-white border-emerald-400'
                              : 'bg-white/80 border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-white shadow-sm'
                          }`}
                          title="장바구니 빠른 담기"
                          aria-label="장바구니 담기"
                        >
                          {quickAddedId === product.id ? (
                            <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          ) : (
                            <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
