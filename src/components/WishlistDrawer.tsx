import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product } from '../types';
import { AccessoryVisual } from './AccessoryVisual';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      aria-labelledby="wishlist-drawer-title"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-6 sm:pl-10">
        <div className="pointer-events-auto w-screen max-w-md bg-gradient-to-b from-rose-50/95 via-white/95 to-sky-50/95 border-l border-white flex flex-col justify-between shadow-2xl">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-900/10 bg-white/80 backdrop-blur-md flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Heart className="w-5 h-5 text-pink-500 fill-pink-500" />
              <span>관심 상품 위시리스트 ({wishlistProducts.length})</span>
            </h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-900/5"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistProducts.length === 0 ? (
              <div className="py-24 text-center space-y-3">
                <div className="text-4xl">🤍</div>
                <div className="text-sm font-bold text-slate-900">
                  위시리스트가 비어 있습니다.
                </div>
                <p className="text-xs text-slate-600">
                  마음에 드는 도트코어, 엔젤코어, 발레코어 케이스의 하트 버튼을 눌러보세요.
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-slate-900 text-white font-extrabold text-xs"
                >
                  컬렉션 둘러보기
                </button>
              </div>
            ) : (
              wishlistProducts.map((p) => (
                <div
                  key={p.id}
                  className="flex gap-4 p-3.5 rounded-2xl bg-white/85 border border-white shadow-sm relative group"
                >
                  <div className={`w-16 h-22 rounded-xl ${p.imageUrl ? 'bg-white' : 'bg-gradient-to-b from-rose-50 to-sky-50'} border border-slate-200/70 flex items-center justify-center shrink-0 overflow-hidden p-1`}>
                    {p.imageUrl ? (
                      <img
                        src={p.imageUrl}
                        alt={p.koreanName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain rounded-md"
                      />
                    ) : (
                      <AccessoryVisual
                        category={p.category}
                        patternType={p.visualStyle.patternType}
                        accentColor={p.visualStyle.accentColor}
                        bgGradient={p.visualStyle.bgGradient}
                        size="sm"
                      />
                    )}
                  </div>

                  <div className="flex-1 flex flex-col justify-between text-xs">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4 className="font-bold text-slate-900 line-clamp-1">{p.koreanName}</h4>
                        <button
                          onClick={() => onRemoveFromWishlist(p.id)}
                          className="text-slate-400 hover:text-rose-500 p-0.5"
                          title="삭제"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                        {p.core.toUpperCase()} CORE
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-900/10">
                      <div className="font-mono font-bold text-sm text-slate-900 tabular-nums">
                        ₩{p.price.toLocaleString()}
                      </div>
                      <button
                        onClick={() => {
                          onAddToCart(p);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] flex items-center gap-1 transition-colors"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>장바구니 담기</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-slate-900/10 bg-white/85 backdrop-blur-md">
            <button
              onClick={onClose}
              className="w-full py-3.5 rounded-xl bg-white border border-slate-300 text-slate-900 font-extrabold text-xs uppercase tracking-wider hover:bg-slate-50"
            >
              닫기
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
