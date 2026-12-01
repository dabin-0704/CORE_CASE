import React, { useMemo, useState } from 'react';
import {
  X,
  Star,
  CheckCircle,
  MessageSquarePlus,
  Filter,
  RotateCcw,
} from 'lucide-react';
import { Product, ProductReview } from '../types';
import { AccessoryVisual } from './AccessoryVisual';

interface ProductReviewModalProps {
  product: Product | null;
  reviews: ProductReview[];
  onClose: () => void;
  onAddReview: (review: Omit<ProductReview, 'id' | 'date'>) => void;
  initialColorFilter?: string;
  initialModelFilter?: string;
  initialTypeFilter?: string;
}

export const ProductReviewModal: React.FC<ProductReviewModalProps> = ({
  product,
  reviews,
  onClose,
  onAddReview,
  initialColorFilter,
  initialModelFilter,
  initialTypeFilter,
}) => {
  if (!product) return null;

  return (
    <ProductReviewModalContent
      key={product.id}
      product={product}
      reviews={reviews}
      onClose={onClose}
      onAddReview={onAddReview}
      initialColorFilter={initialColorFilter}
      initialModelFilter={initialModelFilter}
      initialTypeFilter={initialTypeFilter}
    />
  );
};

interface ProductReviewModalContentProps
  extends Omit<ProductReviewModalProps, 'product'> {
  product: Product;
}

const ProductReviewModalContent: React.FC<ProductReviewModalContentProps> = ({
  product,
  reviews,
  onClose,
  onAddReview,
  initialColorFilter,
  initialModelFilter,
  initialTypeFilter,
}) => {
  const [selectedColorFilter, setSelectedColorFilter] = useState<string>('all');
  const [selectedModelFilter, setSelectedModelFilter] = useState<string>('all');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'rating-desc' | 'rating-asc'>('latest');

  // Write review form state
  const [isWriteOpen, setIsWriteOpen] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [ratingInput, setRatingInput] = useState(5);
  const [formColor, setFormColor] = useState<string>(
    initialColorFilter || product.colors[0]?.name || ''
  );
  const [formModel, setFormModel] = useState<string>(
    initialModelFilter || product.supportedModels[0] || ''
  );
  const [formType, setFormType] = useState<string>(
    initialTypeFilter || product.caseTypes?.[0]?.name || ''
  );
  const [commentInput, setCommentInput] = useState('');
  const [formError, setFormError] = useState('');
  const [justSubmitted, setJustSubmitted] = useState(false);

  const productReviews = useMemo(
    () => reviews.filter((r) => r.productId === product.id),
    [reviews, product.id]
  );

  const averageRating = useMemo(() => {
    if (productReviews.length === 0) return product.rating.toFixed(1);
    const sum = productReviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / productReviews.length).toFixed(1);
  }, [productReviews, product.rating]);

  // Option counts for quick visual feedback
  const colorCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    product.colors.forEach((c) => {
      counts[c.name] = productReviews.filter((r) => r.selectedColor === c.name).length;
    });
    return counts;
  }, [product.colors, productReviews]);

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    product.caseTypes?.forEach((t) => {
      counts[t.name] = productReviews.filter((r) => r.selectedType === t.name).length;
    });
    return counts;
  }, [product.caseTypes, productReviews]);

  const modelCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    product.supportedModels.forEach((m) => {
      counts[m] = productReviews.filter((r) => r.selectedModel === m).length;
    });
    return counts;
  }, [product.supportedModels, productReviews]);

  const filteredReviews = useMemo(() => {
    return productReviews
      .filter((r) => {
        if (selectedColorFilter !== 'all' && r.selectedColor !== selectedColorFilter) {
          return false;
        }
        if (selectedTypeFilter !== 'all' && r.selectedType !== selectedTypeFilter) {
          return false;
        }
        if (selectedModelFilter !== 'all' && r.selectedModel !== selectedModelFilter) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating-desc') return b.rating - a.rating;
        if (sortBy === 'rating-asc') return a.rating - b.rating;
        return b.date.localeCompare(a.date);
      });
  }, [
    productReviews,
    selectedColorFilter,
    selectedTypeFilter,
    selectedModelFilter,
    sortBy,
  ]);

  const hasActiveFilter =
    selectedColorFilter !== 'all' ||
    selectedModelFilter !== 'all' ||
    selectedTypeFilter !== 'all';

  const handleResetFilters = () => {
    setSelectedColorFilter('all');
    setSelectedModelFilter('all');
    setSelectedTypeFilter('all');
  };

  const handleApplyViewingOptions = () => {
    setSelectedColorFilter(initialColorFilter || 'all');
    setSelectedModelFilter(initialModelFilter || 'all');
    setSelectedTypeFilter(initialTypeFilter || 'all');
  };

  const hasInitialViewingOption = Boolean(
    initialColorFilter || initialModelFilter || initialTypeFilter
  );

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedComment = commentInput.trim();
    if (trimmedComment.length < 5) {
      setFormError('리뷰 내용을 5자 이상 입력해 주세요.');
      return;
    }

    onAddReview({
      productId: product.id,
      userName: authorName.trim() || '코어*객',
      rating: ratingInput,
      comment: trimmedComment,
      selectedModel: product.supportedModels.length > 0 ? formModel : undefined,
      selectedColor: product.colors.length > 0 ? formColor : undefined,
      selectedType:
        product.caseTypes && product.caseTypes.length > 0 ? formType : undefined,
    });

    setCommentInput('');
    setAuthorName('');
    setRatingInput(5);
    setFormError('');
    setIsWriteOpen(false);
    setJustSubmitted(true);
    handleResetFilters();
    setTimeout(() => setJustSubmitted(false), 3000);
  };

  return (
    <div
      className="fixed inset-0 z-[60] overflow-y-auto bg-slate-900/45 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-gradient-to-br from-rose-50/95 via-white/95 to-sky-50/95 border border-white rounded-3xl overflow-hidden shadow-2xl my-6 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-900/10 bg-white/85 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden p-1 shrink-0">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.koreanName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              ) : (
                <AccessoryVisual
                  category={product.category}
                  patternType={product.visualStyle.patternType}
                  accentColor={product.visualStyle.accentColor}
                  bgGradient={product.visualStyle.bgGradient}
                  size="sm"
                />
              )}
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                상품 리뷰 창 · {product.core.toUpperCase()} CORE
              </div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 truncate">
                {product.koreanName}
              </h2>
              {product.source && (
                <div className="text-[11px] text-slate-500 font-medium">
                  출처: {product.source}
                </div>
              )}
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-900/5 transition-colors shrink-0"
            aria-label="리뷰 창 닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-6 space-y-5">
          {/* Rating Summary + Write Toggle */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white/85 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-center justify-center px-4 py-2.5 rounded-xl bg-amber-50/90 border border-amber-200/70">
                <div className="text-2xl font-black text-slate-900 font-mono tabular-nums leading-none">
                  {averageRating}
                </div>
                <div className="flex text-amber-400 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
              </div>
              <div>
                <div className="text-sm font-extrabold text-slate-900">
                  등록된 구매 리뷰{' '}
                  <span className="font-mono text-pink-600">{productReviews.length}건</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  옵션별 필터를 선택해 기종·디자인별 실제 후기를 비교해 보세요.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsWriteOpen((prev) => !prev)}
              className="px-4 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-extrabold flex items-center justify-center gap-2 transition-all shadow-md shrink-0"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>{isWriteOpen ? '작성 창 닫기' : '리뷰 작성하기'}</span>
            </button>
          </div>

          {justSubmitted && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold text-center">
              ✓ 소중한 리뷰가 정상적으로 등록되었습니다!
            </div>
          )}

          {/* Write Review Form */}
          {isWriteOpen && (
            <form
              onSubmit={handleSubmitReview}
              className="p-5 rounded-2xl bg-white border border-pink-200/80 shadow-md space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-slate-900">새 리뷰 작성하기</h3>
                <span className="text-[11px] text-slate-500">구매 옵션을 함께 선택해 주세요</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    작성자 닉네임
                  </label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="예: 김*지 (미입력 시 코어*객)"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    별점 선택 ({ratingInput}점)
                  </label>
                  <div className="flex items-center gap-1.5 h-[34px] px-3 rounded-xl bg-slate-50 border border-slate-200">
                    {[1, 2, 3, 4, 5].map((starVal) => (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setRatingInput(starVal)}
                        className="p-0.5 transition-transform hover:scale-110"
                        aria-label={`${starVal}점`}
                      >
                        <Star
                          className={`w-4 h-4 ${
                            starVal <= ratingInput
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Option Selectors for the Review */}
              {(product.supportedModels.length > 0 ||
                product.colors.length > 0 ||
                (product.caseTypes && product.caseTypes.length > 0)) && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {product.supportedModels.length > 0 && (
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        구매 기종
                      </label>
                      <select
                        value={formModel}
                        onChange={(e) => setFormModel(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                      >
                        {product.supportedModels.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {product.caseTypes && product.caseTypes.length > 0 && (
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        구매 타입
                      </label>
                      <select
                        value={formType}
                        onChange={(e) => setFormType(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                      >
                        {product.caseTypes.map((t) => (
                          <option key={t.name} value={t.name}>
                            {t.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {product.colors.length > 0 && (
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        구매 디자인/색상
                      </label>
                      <select
                        value={formColor}
                        onChange={(e) => setFormColor(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-pink-400"
                      >
                        {product.colors.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              )}

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  리뷰 내용
                </label>
                <textarea
                  rows={3}
                  value={commentInput}
                  onChange={(e) => {
                    setCommentInput(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="제품 실물 색감, 그립감, 마감 퀄리티 등 솔직한 후기를 남겨주세요."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-pink-400 resize-none"
                />
                {formError && (
                  <div className="text-[11px] text-rose-500 font-bold mt-1">{formError}</div>
                )}
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsWriteOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-pink-500 text-white hover:bg-pink-400 text-xs font-extrabold shadow-sm"
                >
                  리뷰 등록하기
                </button>
              </div>
            </form>
          )}

          {/* Option-by-Option Filter Controls */}
          <div className="p-4 rounded-2xl bg-white/85 border border-slate-200/80 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
                <Filter className="w-3.5 h-3.5 text-pink-500" />
                <span>옵션별 리뷰 구분 보기</span>
                <span className="text-[11px] font-mono text-slate-500 ml-1">
                  ({filteredReviews.length}건)
                </span>
              </div>

              <div className="flex items-center gap-2">
                {hasInitialViewingOption && !hasActiveFilter && (
                  <button
                    type="button"
                    onClick={handleApplyViewingOptions}
                    className="px-2.5 py-1 rounded-lg bg-pink-50 border border-pink-200 text-pink-700 text-[11px] font-bold hover:bg-pink-100 transition-colors"
                  >
                    현재 선택한 옵션만 보기
                  </button>
                )}
                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-bold hover:bg-slate-200 flex items-center gap-1 transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>필터 초기화</span>
                  </button>
                )}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-[11px] font-bold text-slate-700 focus:outline-none focus:border-pink-400"
                >
                  <option value="latest">최신순</option>
                  <option value="rating-desc">별점 높은순</option>
                  <option value="rating-asc">별점 낮은순</option>
                </select>
              </div>
            </div>

            {/* Design / Color Option Tabs */}
            {product.colors.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-slate-500">디자인 / 색상 옵션</div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedColorFilter('all')}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all ${
                      selectedColorFilter === 'all'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-pink-300'
                    }`}
                  >
                    전체 ({productReviews.length})
                  </button>
                  {product.colors.map((color) => {
                    const isSelected = selectedColorFilter === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColorFilter(color.name)}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-pink-300'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-slate-300 shrink-0"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                        <span className={`font-mono ${isSelected ? 'text-pink-300' : 'text-slate-400'}`}>
                          ({colorCounts[color.name] || 0})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Case Type Option Tabs */}
            {product.caseTypes && product.caseTypes.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-slate-500">타입 옵션</div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedTypeFilter('all')}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all ${
                      selectedTypeFilter === 'all'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-pink-300'
                    }`}
                  >
                    전체 타입 ({productReviews.length})
                  </button>
                  {product.caseTypes.map((typeOpt) => {
                    const isSelected = selectedTypeFilter === typeOpt.name;
                    return (
                      <button
                        key={typeOpt.name}
                        type="button"
                        onClick={() => setSelectedTypeFilter(typeOpt.name)}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all ${
                          isSelected
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-pink-300'
                        }`}
                      >
                        {typeOpt.name}{' '}
                        <span className={`font-mono ${isSelected ? 'text-pink-300' : 'text-slate-400'}`}>
                          ({typeCounts[typeOpt.name] || 0})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Device Model Option Dropdown */}
            {product.supportedModels.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-slate-500">기종 옵션</div>
                <select
                  value={selectedModelFilter}
                  onChange={(e) => setSelectedModelFilter(e.target.value)}
                  className="w-full sm:w-auto min-w-[240px] bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-pink-400"
                >
                  <option value="all">전체 기종 ({productReviews.length}건)</option>
                  {product.supportedModels.map((model) => (
                    <option key={model} value={model}>
                      {model} ({modelCounts[model] || 0}건)
                    </option>
                  ))}
                </select>
              </div>
            )}

            {product.supportedModels.length === 0 &&
              product.colors.length === 0 &&
              (!product.caseTypes || product.caseTypes.length === 0) && (
                <div className="text-[11px] text-slate-500">
                  단일 옵션 상품입니다. 등록된 전체 리뷰를 확인하실 수 있습니다.
                </div>
              )}
          </div>

          {/* Review Cards List */}
          {filteredReviews.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white/80 border border-slate-200 text-center space-y-3">
              <div className="text-sm font-bold text-slate-700">
                선택하신 옵션에 해당하는 리뷰가 아직 없습니다.
              </div>
              <p className="text-xs text-slate-500">
                필터를 초기화하여 전체 리뷰를 보거나 첫 번째 리뷰를 작성해 보세요!
              </p>
              <div className="flex justify-center gap-2 pt-1">
                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    전체 리뷰 보기
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsWriteOpen(true)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
                >
                  첫 리뷰 작성하기
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-4 sm:p-5 rounded-2xl bg-white/90 border border-slate-200/80 shadow-sm space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex text-amber-400">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                      <span className="text-xs font-extrabold text-slate-900">
                        {rev.userName}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-600">
                        <CheckCircle className="w-3 h-3" />
                        구매인증
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">{rev.date}</span>
                  </div>

                  {/* Option Badges */}
                  {(rev.selectedModel || rev.selectedColor || rev.selectedType) && (
                    <div className="flex flex-wrap gap-1.5 text-[11px]">
                      {rev.selectedModel && (
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold border border-slate-200/70">
                          기종: {rev.selectedModel}
                        </span>
                      )}
                      {rev.selectedType && (
                        <span className="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-800 font-semibold border border-sky-200/70">
                          타입: {rev.selectedType}
                        </span>
                      )}
                      {rev.selectedColor && (
                        <span className="px-2.5 py-1 rounded-lg bg-pink-50 text-pink-800 font-semibold border border-pink-200/70">
                          디자인/색상: {rev.selectedColor}
                        </span>
                      )}
                    </div>
                  )}

                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
