import React, { useState, useEffect, useMemo } from 'react';
import {
  PRODUCTS,
  REVIEWS,
} from './data/products';
import { INITIAL_PRODUCT_REVIEWS } from './data/reviews';
import {
  Product,
  CartItem,
  CoreType,
  ProductCaseTypeOption,
  ProductReview,
  MemberProfile,
  MemberOrderSummary,
  LocalUser,
} from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FAQSection } from './components/FAQSection';
import { CreditSection } from './components/CreditSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductReviewModal } from './components/ProductReviewModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal, CompletedOrderPayload } from './components/CheckoutModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';

export default function App() {
  // Navigation & Core filter state
  const [activeCore, setActiveCore] = useState<CoreType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Cart state with localStorage persistence
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('core_case_cart');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    // Default initial cart items for immediate rich feel
    const defaultProduct1 = PRODUCTS.find((p) => p.id === 'ballet-case-01') || PRODUCTS[4];
    const defaultProduct2 = PRODUCTS.find((p) => p.id === 'strap-01') || PRODUCTS[8];
    return [
      {
        cartId: 'init-1',
        product: defaultProduct1,
        selectedModel: 'iPhone 17 Pro',
        selectedColor: defaultProduct1.colors[0],
        quantity: 1,
        unitPrice: defaultProduct1.price,
      },
      {
        cartId: 'init-2',
        product: defaultProduct2,
        selectedModel: defaultProduct2.supportedModels[0] || '',
        selectedColor: defaultProduct2.colors[0],
        quantity: 1,
        unitPrice: defaultProduct2.price,
      },
    ];
  });

  // Wishlist state with localStorage persistence
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('core_case_wishlist');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    return ['angel-case-01', 'dot-case-01'];
  });

  // Modals & Drawers state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [reviewModalContext, setReviewModalContext] = useState<{
    product: Product;
    initialColor?: string;
    initialModel?: string;
    initialType?: string;
  } | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderTrackingOpen, setIsOrderTrackingOpen] = useState(false);
  const [trackingOrderId, setTrackingOrderId] = useState('');
  const [trackingEmail, setTrackingEmail] = useState('');

  // Product reviews state with localStorage persistence (merged with initial catalog reviews)
  const [productReviews, setProductReviews] = useState<ProductReview[]>(() => {
    try {
      const saved = localStorage.getItem('core_case_reviews');
      if (saved) {
        const parsed: ProductReview[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const initialIds = new Set(INITIAL_PRODUCT_REVIEWS.map((r) => r.id));
          const customReviews = parsed.filter((r) => !initialIds.has(r.id));
          return [...customReviews, ...INITIAL_PRODUCT_REVIEWS];
        }
      }
    } catch (e) {
      // ignore
    }
    return INITIAL_PRODUCT_REVIEWS;
  });

  // Discount & Coupon
  const [discountRate, setDiscountRate] = useState(0);
  const [couponCode, setCouponCode] = useState('');

  // UI-only Member state (no server or credential storage)
  const [user, setUser] = useState<LocalUser | null>(null);
  const [memberProfile, setMemberProfile] = useState<MemberProfile | null>(null);
  const [memberOrders, setMemberOrders] = useState<MemberOrderSummary[]>([]);
  const [sessionOrderItemsByNumber, setSessionOrderItemsByNumber] = useState<
    Record<string, CartItem[]>
  >({});
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup' | 'account'>('login');

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync cart, wishlist & reviews to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('core_case_cart', JSON.stringify(cartItems));
    } catch (e) {}
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('core_case_wishlist', JSON.stringify(wishlistIds));
    } catch (e) {}
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem('core_case_reviews', JSON.stringify(productReviews));
    } catch (e) {}
  }, [productReviews]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Products dictionary by ID (needed before auth hydration)
  const productsById = useMemo(() => {
    const map: Record<string, Product> = {};
    PRODUCTS.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, []);

  const handleOpenAuth = (mode?: 'login' | 'signup' | 'account') => {
    if (mode) {
      setAuthModalMode(mode);
    } else if (user) {
      setAuthModalMode(memberProfile ? 'account' : 'signup');
    } else {
      setAuthModalMode('login');
    }
    setIsAuthModalOpen(true);
  };

  const handleLogin = (params: { email: string }) => {
    const normalizedEmail = params.email.trim().toLowerCase();
    const defaultName = normalizedEmail.split('@')[0] || '코어회원';
    const uid = `ui-member-${Date.now()}`;
    const profile: MemberProfile = {
      uid,
      email: normalizedEmail,
      fullName: defaultName,
      nickname: defaultName,
      favoriteCore: 'ballet',
      preferredDevice: 'iPhone 17 Pro',
      agreedTerms: true,
      marketingConsent: false,
    };
    setUser({ uid, email: normalizedEmail, displayName: defaultName });
    setMemberProfile(profile);
    setTrackingEmail(normalizedEmail);
    setTrackingOrderId(
      memberOrders.length > 0 ? memberOrders[0].orderNumber : 'CC-202611-8492'
    );
    showToast(`🤍 ${defaultName}님, 로그인 UI가 적용되었습니다!`);
  };

  const handleCompleteSignup = (params: {
    email: string;
    fullName: string;
    nickname: string;
    favoriteCore: 'dot' | 'angel' | 'ballet';
    preferredDevice: string;
    marketingConsent: boolean;
  }) => {
    const normalizedEmail = params.email.trim().toLowerCase();
    const trimmedNickname = params.nickname.trim();
    const trimmedName = params.fullName.trim();
    const uid = `ui-member-${Date.now()}`;
    const profile: MemberProfile = {
      uid,
      email: normalizedEmail,
      fullName: trimmedName,
      nickname: trimmedNickname,
      favoriteCore: params.favoriteCore,
      preferredDevice: params.preferredDevice,
      agreedTerms: true,
      marketingConsent: params.marketingConsent,
    };
    setUser({ uid, email: normalizedEmail, displayName: trimmedNickname });
    setMemberProfile(profile);
    setTrackingEmail(normalizedEmail);
    setTrackingOrderId('CC-202611-8492');
    showToast(`🎉 ${trimmedNickname}님, 회원가입 화면이 완료되었습니다!`);
  };

  const handleUpdateProfile = (params: {
    fullName: string;
    nickname: string;
    favoriteCore: 'dot' | 'angel' | 'ballet';
    preferredDevice: string;
    marketingConsent: boolean;
  }) => {
    if (!user || !memberProfile) return;
    const updated: MemberProfile = {
      ...memberProfile,
      fullName: params.fullName.trim(),
      nickname: params.nickname.trim(),
      favoriteCore: params.favoriteCore,
      preferredDevice: params.preferredDevice,
      marketingConsent: params.marketingConsent,
    };
    setUser((prev) => (prev ? { ...prev, displayName: updated.nickname } : prev));
    setMemberProfile(updated);
    setTrackingEmail(updated.email || user.email || '');
    showToast('✨ 회원 정보가 업데이트되었습니다.');
  };

  const handleLogout = () => {
    setUser(null);
    setMemberProfile(null);
    setMemberOrders([]);
    setSessionOrderItemsByNumber({});
    setTrackingOrderId('');
    setTrackingEmail('');
    showToast('로그아웃되었습니다.');
  };

  // Review stats per product
  const reviewStatsByProductId = useMemo(() => {
    const stats: Record<string, { count: number; rating: string }> = {};
    PRODUCTS.forEach((p) => {
      const items = productReviews.filter((r) => r.productId === p.id);
      if (items.length > 0) {
        const avg = items.reduce((acc, r) => acc + r.rating, 0) / items.length;
        stats[p.id] = { count: items.length, rating: avg.toFixed(1) };
      } else {
        stats[p.id] = { count: 0, rating: p.rating.toFixed(1) };
      }
    });
    return stats;
  }, [productReviews]);

  const handleOpenProductReviews = (
    product: Product,
    options?: { color?: string; model?: string; type?: string }
  ) => {
    setReviewModalContext({
      product,
      initialColor: options?.color,
      initialModel: options?.model,
      initialType: options?.type,
    });
  };

  const handleAddProductReview = (review: Omit<ProductReview, 'id' | 'date'>) => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const dateStr = `${yyyy}.${mm}.${dd}`;
    const displayAuthor =
      review.userName === '코어*객' && memberProfile?.nickname
        ? memberProfile.nickname
        : review.userName;

    const newReview: ProductReview = {
      ...review,
      userName: displayAuthor,
      uid: user?.uid,
      id: `pr-user-${Date.now()}`,
      date: dateStr,
    };
    setProductReviews((prev) => [newReview, ...prev]);

    showToast('⭐ 소중한 상품 리뷰가 등록되었습니다!');
  };

  // Featured products per core for the hero section
  const heroFeaturedProducts = useMemo(() => {
    return {
      dot: PRODUCTS.find((p) => p.id === 'dot-case-01') || PRODUCTS[0],
      angel: PRODUCTS.find((p) => p.id === 'angel-case-01') || PRODUCTS[4],
      ballet: PRODUCTS.find((p) => p.id === 'ballet-case-01') || PRODUCTS[7],
    };
  }, []);

  // Wishlist products array
  const wishlistProducts = useMemo(() => {
    return wishlistIds
      .map((id) => productsById[id])
      .filter((p): p is Product => Boolean(p));
  }, [wishlistIds, productsById]);

  // Cart operations
  const handleAddToCart = (
    product: Product,
    model: string,
    color: Product['colors'][number] | undefined,
    quantity: number,
    selectedType?: ProductCaseTypeOption
  ) => {
    const typeDelta = selectedType ? selectedType.priceDelta : 0;
    const unitPrice = product.price + typeDelta;
    const cartId = `${product.id}-${model}-${selectedType?.name || 'default'}-${color?.name || 'default'}`;

    const existing = cartItems.find((item) => item.cartId === cartId);
    const updatedItem: CartItem = existing
      ? { ...existing, quantity: existing.quantity + quantity }
      : {
          cartId,
          product,
          selectedModel: model,
          selectedColor: color,
          selectedType: selectedType?.name,
          quantity,
          unitPrice,
        };

    const nextCart = existing
      ? cartItems.map((item) => (item.cartId === cartId ? updatedItem : item))
      : [...cartItems, updatedItem];

    setCartItems(nextCart);

    showToast(`🛍️ "${product.koreanName}" 상품이 쇼핑백에 담겼습니다!`);
  };

  const handleQuickAddToCart = (product: Product) => {
    handleAddToCart(
      product,
      product.supportedModels[0] || '',
      product.colors[0],
      1,
      product.caseTypes?.[0]
    );
  };

  const handleBuyNow = (
    product: Product,
    model: string,
    color: Product['colors'][number] | undefined,
    quantity: number,
    selectedType?: ProductCaseTypeOption
  ) => {
    handleAddToCart(product, model, color, quantity, selectedType);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    const target = cartItems.find((it) => it.cartId === cartId);
    if (!target) return;
    const nextQty = target.quantity + delta;

    const nextCart = cartItems
      .map((it) => {
        if (it.cartId === cartId) {
          return nextQty > 0 ? { ...it, quantity: nextQty } : null;
        }
        return it;
      })
      .filter((it): it is CartItem => it !== null);

    setCartItems(nextCart);
  };

  const handleRemoveCartItem = (cartId: string) => {
    const nextCart = cartItems.filter((it) => it.cartId !== cartId);
    setCartItems(nextCart);
  };

  const handleToggleWishlist = (product: Product) => {
    const isIncluded = wishlistIds.includes(product.id);
    const nextWishlist = isIncluded
      ? wishlistIds.filter((id) => id !== product.id)
      : [...wishlistIds, product.id];

    setWishlistIds(nextWishlist);
    if (isIncluded) {
      showToast(`관심 상품에서 삭제되었습니다.`);
    } else {
      showToast(`🤍 "${product.koreanName}" 위시리스트에 담겼습니다!`);
    }
  };

  const handleApplyCoupon = (code: string) => {
    if (code.toUpperCase() === 'CORE10' || code.toUpperCase() === 'WELCOME10') {
      setDiscountRate(0.1);
      setCouponCode(code.toUpperCase());
      showToast(`🎟️ 10% 할인 쿠폰이 적용되었습니다!`);
      return true;
    }
    return false;
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Cart Totals calculation
  const subtotal = cartItems.reduce((acc, it) => acc + it.unitPrice * it.quantity, 0);
  const discountAmount = Math.floor(subtotal * discountRate);
  const discountedSubtotal = subtotal - discountAmount;
  const shippingFee = subtotal >= 30000 || cartItems.length === 0 ? 0 : 3000;
  const grandTotal = discountedSubtotal + shippingFee;

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-transparent text-slate-900 flex flex-col font-sans selection:bg-pink-400 selection:text-white">
      {/* 1. Header & Navigation */}
      <Navbar
        activeCore={activeCore}
        onSelectCore={(core) => {
          setActiveCore(core);
          handleScrollToSection('catalog');
        }}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenOrderTracking={() => setIsOrderTrackingOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isSearchOpen={isSearchOpen}
        onToggleSearch={() => setIsSearchOpen(!isSearchOpen)}
        onNavigateSection={handleScrollToSection}
        products={PRODUCTS}
        onOpenProductDetail={setSelectedProduct}
        user={user}
        memberProfile={memberProfile}
        onOpenAuth={handleOpenAuth}
      />

      {/* 2. Hero Editorial Section */}
      <main className="flex-1">
        <HeroSection
          activeCore={activeCore}
          onSelectCore={setActiveCore}
          featuredProducts={heroFeaturedProducts}
          totalProducts={PRODUCTS.length}
          onOpenProductDetail={setSelectedProduct}
          onExploreCatalog={() => handleScrollToSection('catalog')}
        />

        {/* 3. Primary Storefront Catalog: Ready-Designed Cases & Accessories */}
        <CatalogSection
          products={PRODUCTS}
          activeCore={activeCore}
          onSelectCore={setActiveCore}
          onOpenProductDetail={setSelectedProduct}
          onOpenProductReviews={(product) => handleOpenProductReviews(product)}
          onQuickAddToCart={handleQuickAddToCart}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          reviewStats={reviewStatsByProductId}
        />

        {/* 4. Craftsmanship & Tech Specs Bento */}
        <CraftsmanshipSection />

        {/* 6. Verified Customer Reviews */}
        <ReviewsSection reviews={REVIEWS} />

        {/* 7. Frequently Asked Questions (FAQ) */}
        <FAQSection />

        {/* 8. Project Credit */}
        <CreditSection />
      </main>

      {/* 8. Footer */}
      <Footer
        onSelectCore={setActiveCore}
        onNavigateSection={handleScrollToSection}
        onShowToast={showToast}
        onOpenOrderTracking={() => setIsOrderTrackingOpen(true)}
      />

      {/* Product Detail Modal (PDP) */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onOpenReviews={handleOpenProductReviews}
        reviewStats={
          selectedProduct ? reviewStatsByProductId[selectedProduct.id] : undefined
        }
      />

      {/* Per-Product Review Window (with Option-by-Option Filtering) */}
      <ProductReviewModal
        product={reviewModalContext?.product || null}
        reviews={productReviews}
        onClose={() => setReviewModalContext(null)}
        onAddReview={handleAddProductReview}
        initialColorFilter={reviewModalContext?.initialColor}
        initialModelFilter={reviewModalContext?.initialModel}
        initialTypeFilter={reviewModalContext?.initialType}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        discountRate={discountRate}
        onApplyCoupon={handleApplyCoupon}
        couponCode={couponCode}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={(id) => {
          const nextWishlist = wishlistIds.filter((pId) => pId !== id);
          setWishlistIds(nextWishlist);
          showToast(`위시리스트에서 제거되었습니다.`);
        }}
        onAddToCart={(p) => {
          handleQuickAddToCart(p);
          setIsWishlistOpen(false);
          setIsCartOpen(true);
        }}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        subtotal={subtotal}
        discountAmount={discountAmount}
        shippingFee={shippingFee}
        grandTotal={grandTotal}
        memberProfile={memberProfile}
        userEmail={user?.email}
        onOrderComplete={(generatedOrderNum, payload?: CompletedOrderPayload) => {
          const orderedSnapshot = [...cartItems];
          if (generatedOrderNum) {
            setTrackingOrderId(generatedOrderNum);
            setSessionOrderItemsByNumber((prev) => ({
              ...prev,
              [generatedOrderNum]: orderedSnapshot,
            }));
          }
          if (payload?.customerEmail) {
            setTrackingEmail(payload.customerEmail);
          }
          setCartItems([]);
          if (user && memberProfile && payload) {
            const now = new Date();
            const orderSummary: MemberOrderSummary = {
              ...payload,
              status: 'ordered',
              createdAtLabel: `${now.getFullYear()}.${String(
                now.getMonth() + 1
              ).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`,
            };
            setMemberOrders((prev) => [orderSummary, ...prev]);
          }
          showToast(`🎉 결제가 정상적으로 승인되었습니다!`);
        }}
        onTrackOrder={(orderId, email) => {
          setTrackingOrderId(orderId);
          setTrackingEmail(email);
          setIsOrderTrackingOpen(true);
        }}
      />

      {/* Order Tracking Modal */}
      <OrderTrackingModal
        isOpen={isOrderTrackingOpen}
        onClose={() => setIsOrderTrackingOpen(false)}
        initialOrderId={trackingOrderId}
        initialEmail={trackingEmail}
        memberProfile={memberProfile}
        userEmail={user?.email}
        memberOrders={memberOrders}
        sessionOrderItemsByNumber={sessionOrderItemsByNumber}
      />

      {/* Member Login / Sign-up / Account Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        initialMode={authModalMode}
        onClose={() => setIsAuthModalOpen(false)}
        user={user}
        memberProfile={memberProfile}
        orders={memberOrders}
        wishlistCount={wishlistIds.length}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        appliedCouponCode={couponCode}
        onLogin={handleLogin}
        onCompleteSignup={handleCompleteSignup}
        onUpdateProfile={handleUpdateProfile}
        onLogout={handleLogout}
        onApplyWelcomeCoupon={() => handleApplyCoupon('CORE10')}
        onTrackOrder={(orderNumber, email) => {
          setTrackingOrderId(orderNumber);
          setTrackingEmail(email);
          setIsOrderTrackingOpen(true);
        }}
      />

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-white/95 backdrop-blur-xl border border-pink-200 px-5 py-3.5 rounded-2xl shadow-xl text-xs font-bold text-slate-900 flex items-center gap-2.5 animate-bounce">
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
