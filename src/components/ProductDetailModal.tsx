import React, { useState } from 'react';
import { X, ShieldCheck, Zap, Sparkles, ShoppingBag, Check, Star, MessageSquareText } from 'lucide-react';
import { Product, ProductCaseTypeOption, ProductColor } from '../types';
import { AccessoryVisual } from './AccessoryVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    model: string,
    color: ProductColor | undefined,
    quantity: number,
    selectedType?: ProductCaseTypeOption
  ) => void;
  onBuyNow: (
    product: Product,
    model: string,
    color: ProductColor | undefined,
    quantity: number,
    selectedType?: ProductCaseTypeOption
  ) => void;
  onOpenReviews: (
    product: Product,
    options?: { color?: string; model?: string; type?: string }
  ) => void;
  reviewStats?: { count: number; rating: string };
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
  onOpenReviews,
  reviewStats,
}) => {
  if (!product) return null;

  return (
    <ProductDetailModalContent
      key={product.id}
      product={product}
      onClose={onClose}
      onAddToCart={onAddToCart}
      onBuyNow={onBuyNow}
      onOpenReviews={onOpenReviews}
      reviewStats={reviewStats}
    />
  );
};

interface ProductDetailModalContentProps extends Omit<ProductDetailModalProps, 'product'> {
  product: Product;
}

const ProductDetailModalContent: React.FC<ProductDetailModalContentProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
  onOpenReviews,
  reviewStats,
}) => {
  // Initial states
  const [selectedModel, setSelectedModel] = useState<string>(
    product.supportedModels[0] || ''
  );
  const [selectedColor, setSelectedColor] = useState<ProductColor | undefined>(
    product.colors[0]
  );
  const [selectedType, setSelectedType] = useState<ProductCaseTypeOption | undefined>(
    product.caseTypes?.[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [addedToast, setAddedToast] = useState(false);

  const isCase = product.category === 'cases';
  const typeDelta = selectedType ? selectedType.priceDelta : 0;
  const finalUnitPrice = product.price + typeDelta;
  const totalPrice = finalUnitPrice * quantity;

  const handleAdd = () => {
    onAddToCart(
      product,
      selectedModel,
      selectedColor,
      quantity,
      selectedType
    );
    setAddedToast(true);
    setTimeout(() => {
      setAddedToast(false);
      onClose();
    }, 1000);
  };

  const handleBuy = () => {
    onBuyNow(
      product,
      selectedModel,
      selectedColor,
      quantity,
      selectedType
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-gradient-to-br from-rose-50/95 via-white/95 to-sky-50/95 border border-white rounded-3xl overflow-hidden shadow-2xl my-8 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-900/10 bg-white/80 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs">
            <span
              className={`font-bold uppercase tracking-wider ${
                product.core === 'dot'
                  ? 'text-sky-500'
                  : product.core === 'angel'
                  ? 'text-purple-600'
                  : 'text-pink-500'
              }`}
            >
              {product.core.toUpperCase()} CORE
            </span>
            <span className="text-slate-400">/</span>
            <span className="text-slate-500 uppercase">{product.category}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-900/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: 2-Column Contiguous Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto flex-1">
          
          {/* Left Column: Interactive Product Visual & Spec Badges */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-gradient-to-b from-rose-50/60 via-purple-50/50 to-sky-50/60 flex flex-col items-center justify-between border-b lg:border-b-0 lg:border-r border-slate-900/10">
            
            {/* Model Indicator Strip */}
            <div className="w-full flex flex-wrap justify-between items-center gap-2 text-xs text-slate-600 mb-4">
              {selectedModel ? (
                <span>선택 기종: <strong className="text-slate-900">{selectedModel}</strong></span>
              ) : (
                <span>품목: <strong className="text-slate-900">{product.core.toUpperCase()} CORE 액세서리</strong></span>
              )}
              {selectedColor && (
                <span>선택 옵션: <strong className="text-slate-900">{selectedColor.name}</strong></span>
              )}
            </div>

            {/* Central High-Fidelity Display on Studio White Pedestal */}
            <div className="my-auto py-2 w-full flex items-center justify-center overflow-hidden">
              {(selectedColor?.imageUrl || product.imageUrl) ? (
                <div className="relative flex items-center justify-center p-6 bg-white rounded-2xl shadow-lg border border-slate-200/70 w-full max-w-[340px]">
                  <img
                    src={selectedColor?.imageUrl || product.imageUrl}
                    alt={`${product.koreanName}${selectedColor ? ` - ${selectedColor.name}` : ''}`}
                    referrerPolicy="no-referrer"
                    className="h-[360px] sm:h-[400px] w-auto max-w-full object-contain transition-transform hover:scale-[1.03]"
                  />
                </div>
              ) : (
                <AccessoryVisual
                  category={product.category}
                  patternType={product.visualStyle.patternType}
                  accentColor={product.visualStyle.accentColor}
                  bgGradient={product.visualStyle.bgGradient}
                  size="lg"
                />
              )}
            </div>

            {/* Guarantee Strip */}
            <div className="w-full mt-6 pt-4 border-t border-slate-900/10 grid grid-cols-3 gap-2 text-center text-[11px] text-slate-700 font-medium">
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>{product.dropProtection ? `${product.dropProtection} 낙하 보호` : '프리미엄 내구성'}</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Zap className="w-4 h-4 text-amber-500" />
                <span>{product.isMagSafe ? 'MagSafe 호환' : '간편 호환'}</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <Sparkles className="w-4 h-4 text-pink-500" />
                <span>EcoShock™ 보호</span>
              </div>
            </div>

          </div>

          {/* Right Column: Contiguous Purchase Option Controls */}
          <div className="lg:col-span-6 p-6 sm:p-8 space-y-6 flex flex-col justify-between bg-white/60">
            
            <div className="space-y-6">
              
              {/* Product Header */}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  {product.badge && (
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-slate-900 text-white">
                      {product.badge}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onOpenReviews(product, {
                        color: selectedColor?.name,
                        model: selectedModel || undefined,
                        type: selectedType?.name,
                      })
                    }
                    className="flex items-center text-amber-500 text-xs font-mono font-bold hover:underline cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 inline mr-1" />
                    <span>{reviewStats?.rating ?? product.rating}</span>
                    <span className="text-slate-500 font-normal ml-1">
                      ({reviewStats?.count ?? product.reviewCount} 리뷰 보기)
                    </span>
                  </button>
                </div>

                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                  {product.koreanName}
                </h2>
                <div className="text-xs text-slate-500 font-mono mt-0.5">
                  {product.name}
                </div>
                {product.source && (
                  <div className="text-xs text-slate-600 font-medium mt-1.5">
                    출처: {product.source}
                  </div>
                )}

                {/* Price Display */}
                <div className="mt-3 flex flex-wrap items-baseline gap-3">
                  <span className="text-3xl font-black text-slate-900 font-mono tabular-nums">
                    ₩{finalUnitPrice.toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-slate-400 line-through font-mono tabular-nums">
                      ₩{product.originalPrice.toLocaleString()}
                    </span>
                  )}
                  <span className="text-xs text-emerald-600 font-bold">
                    {finalUnitPrice >= 30000 ? '무료 배송 대상' : '3만원 이상 무료 배송'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenReviews(product, {
                      color: selectedColor?.name,
                      model: selectedModel || undefined,
                      type: selectedType?.name,
                    })
                  }
                  className="mt-3 w-full py-2.5 px-3.5 rounded-xl bg-white border border-pink-200/90 hover:border-pink-400 hover:bg-pink-50/60 text-slate-800 text-xs font-bold flex items-center justify-between transition-colors shadow-sm"
                >
                  <span className="flex items-center gap-2">
                    <MessageSquareText className="w-4 h-4 text-pink-500" />
                    <span>
                      옵션별 리뷰 보기 ({reviewStats?.count ?? product.reviewCount}건)
                    </span>
                  </span>
                  <span className="text-[11px] font-extrabold text-pink-600">
                    후기 · 작성하기 →
                  </span>
                </button>
              </div>

              {(() => {
                const modelSection = product.supportedModels.length > 0 && (
                  <div key="model-section">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      {product.modelOptionLabel || product.option1Label || (isCase ? '1. 스마트폰 기종 선택' : '1. 호환 기종 선택')}
                    </label>

                    {isCase ? (
                      <select
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-pink-400 font-medium"
                      >
                        <optgroup label="Apple iPhone">
                          {product.supportedModels
                            .filter((m) => m.startsWith('iPhone'))
                            .map((model) => (
                              <option key={model} value={model}>
                                {model}
                              </option>
                            ))}
                        </optgroup>
                        <optgroup label="Samsung Galaxy">
                          {product.supportedModels
                            .filter((m) => m.startsWith('Galaxy'))
                            .map((model) => (
                              <option key={model} value={model}>
                                {model}
                              </option>
                            ))}
                        </optgroup>
                      </select>
                    ) : (
                      <select
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-pink-400 font-medium"
                      >
                        {product.supportedModels.map((model) => (
                          <option key={model} value={model}>
                            {model}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                );

                const typeSection = product.caseTypes && product.caseTypes.length > 0 && selectedType && (
                  <div key="type-section">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      {product.typeOptionLabel || '2. 타입 선택하기'}: <span className="text-slate-900 font-normal">{selectedType.name}</span>
                    </label>
                    <div className="space-y-2.5">
                      <select
                        value={selectedType.name}
                        onChange={(e) => {
                          const found = product.caseTypes?.find((t) => t.name === e.target.value);
                          if (found) setSelectedType(found);
                        }}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-pink-400 font-medium"
                      >
                        {product.caseTypes.map((typeOpt) => (
                          <option key={typeOpt.name} value={typeOpt.name}>
                            {typeOpt.name}
                          </option>
                        ))}
                      </select>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {product.caseTypes.map((typeOpt) => {
                          const isSelected = selectedType.name === typeOpt.name;
                          return (
                            <button
                              key={typeOpt.name}
                              type="button"
                              onClick={() => setSelectedType(typeOpt)}
                              className={`px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-all text-left flex items-center justify-between gap-2 ${
                                isSelected
                                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                                  : 'bg-white/90 text-slate-700 border-slate-200 hover:border-pink-300'
                              }`}
                            >
                              <span>{typeOpt.name}</span>
                              {typeOpt.priceDelta > 0 && (
                                <span className={`font-mono text-[11px] shrink-0 ${isSelected ? 'text-pink-300' : 'text-pink-600'}`}>
                                  +₩{typeOpt.priceDelta.toLocaleString()}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );

                const designColorSection = product.colors.length > 0 && selectedColor && (
                  <div key="color-section">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      {product.option2Label || (isCase ? '2. 프레임 컬러웨어' : product.supportedModels.length > 0 ? '2. 컬러 선택' : '색상 선택하기')}: <span className="text-slate-900 font-normal">{selectedColor.name}</span>
                    </label>

                    {product.option2Style === 'select' ? (
                      <div className="space-y-2.5">
                        <select
                          value={selectedColor.name}
                          onChange={(e) => {
                            const found = product.colors.find((c) => c.name === e.target.value);
                            if (found) setSelectedColor(found);
                          }}
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-pink-400 font-medium"
                        >
                          {product.colors.map((color) => (
                            <option key={color.name} value={color.name}>
                              {color.name}
                            </option>
                          ))}
                        </select>
                        <div className="flex flex-wrap gap-2">
                          {product.colors.map((color) => {
                            const isSelected = selectedColor.name === color.name;
                            return (
                              <button
                                key={color.name}
                                type="button"
                                onClick={() => setSelectedColor(color)}
                                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all flex items-center gap-1.5 ${
                                  isSelected
                                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                                    : 'bg-white/90 text-slate-700 border-slate-200 hover:border-pink-300'
                                }`}
                              >
                                <span
                                  className="w-3 h-3 rounded-full border border-slate-300 shrink-0"
                                  style={{ backgroundColor: color.hex }}
                                />
                                <span>{color.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-2.5">
                        {product.colors.map((color) => {
                          const isSelected = selectedColor.name === color.name;
                          return (
                            <button
                              key={color.name}
                              onClick={() => setSelectedColor(color)}
                              className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-transform ${
                                isSelected ? 'scale-110 border-slate-900 shadow-md' : 'border-slate-300 hover:scale-105'
                              }`}
                              style={{ backgroundColor: color.hex }}
                              title={color.name}
                            >
                              {isSelected && (
                                <Check className="w-4 h-4 text-white drop-shadow" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );

                if (product.optionOrder === 'design-type-model') {
                  return (
                    <>
                      {designColorSection}
                      {typeSection}
                      {modelSection}
                    </>
                  );
                }

                return (
                  <>
                    {modelSection}
                    {typeSection}
                    {designColorSection}
                  </>
                );
              })()}

              {/* Quantity Selector */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  수량
                </span>
                <div className="flex items-center border border-slate-200 rounded-xl bg-white overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-1.5 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  >
                    -
                  </button>
                  <span className="px-4 text-xs font-bold font-mono tabular-nums text-slate-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 py-1.5 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>
              </div>

            </div>

            {/* Contiguous Sticky Buy Action Bar */}
            <div className="pt-6 border-t border-slate-900/10 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600">최종 결제 예정 금액 ({quantity}개)</span>
                <span className="text-xl font-black text-slate-900 font-mono tabular-nums">
                  ₩{totalPrice.toLocaleString()}
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAdd}
                  className="flex-1 py-4 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>장바구니 담기</span>
                </button>

                <button
                  onClick={handleBuy}
                  className="flex-1 py-4 rounded-xl bg-slate-900 text-white hover:bg-slate-800 font-extrabold text-xs tracking-wider uppercase transition-all shadow-lg"
                >
                  바로 구매하기
                </button>
              </div>

              {addedToast && (
                <div className="text-center text-xs text-emerald-600 font-bold animate-pulse">
                  ✓ 장바구니에 정상적으로 추가되었습니다!
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
