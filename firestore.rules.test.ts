/**
 * Security Rules verification test definitions for CORE_CASE ("Dirty Dozen" Payloads).
 * Executed logically against DRAFT_firestore.rules / firestore.rules before deployment.
 */
export interface SecurityTestCase {
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_TESTS: SecurityTestCase[] = [
  {
    name: '1. Unauthenticated Profile Create',
    operation: 'create',
    path: '/users/userA/public/profile',
    auth: null,
    payload: {
      uid: 'userA',
      nickname: 'guest',
      favoriteCore: 'ballet',
      preferredDevice: 'iPhone 17 Pro',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '2. Unverified Email Spoofing on PII Create',
    operation: 'create',
    path: '/users/userA/private/info',
    auth: { uid: 'userA', email: 'spoof@example.com', email_verified: false },
    payload: {
      uid: 'userA',
      email: 'spoof@example.com',
      fullName: 'Spoofer',
      agreedTerms: true,
      marketingConsent: false,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '3. Cross-Tenant PII Read',
    operation: 'get',
    path: '/users/userB/private/info',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '4. Ghost Field / Shadow Update on Public Profile',
    operation: 'update',
    path: '/users/userA/public/profile',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      uid: 'userA',
      nickname: 'updated',
      favoriteCore: 'angel',
      preferredDevice: 'iPhone 17 Pro',
      role: 'admin',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '5. UID Hijacking on Review Create',
    operation: 'create',
    path: '/reviews/rev1',
    auth: { uid: 'attackerUid', email: 'atk@example.com', email_verified: true },
    payload: {
      uid: 'victimUid',
      productId: 'ballet-case-01',
      userName: '김*연',
      rating: 5,
      date: '2026.12.14',
      selectedColor: '핑크',
      selectedModel: 'iPhone 17 Pro',
      selectedType: '',
      comment: '위조 리뷰',
      isPublic: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '6. Client-Forged Timestamp on Wishlist Create',
    operation: 'create',
    path: '/users/userA/wishlist/dot-case-01',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      uid: 'userA',
      productId: 'dot-case-01',
      createdAt: '2020-01-01T00:00:00Z',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '7. Oversized / Invalid ID Poisoning',
    operation: 'create',
    path: `/users/userA/wishlist/${'x'.repeat(200)}`,
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      uid: 'userA',
      productId: 'dot-case-01',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '8. Type & Bounds Poisoning on Cart Quantity',
    operation: 'create',
    path: '/users/userA/cart/item1',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      uid: 'userA',
      cartId: 'item1',
      productId: 'ballet-case-01',
      selectedModel: 'iPhone 17 Pro',
      selectedColorName: '핑크',
      selectedType: '',
      quantity: 999,
      unitPrice: 12000,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '9. Immutable Email Mutation on Private Info Update',
    operation: 'update',
    path: '/users/userA/private/info',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      email: 'hijacked@example.com',
      fullName: '홍길동',
      marketingConsent: true,
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '10. Order Tampering After Creation',
    operation: 'update',
    path: '/users/userA/orders/CC-202612-1001',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      grandTotal: 0,
      status: 'delivered',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '11. Cross-Tenant List Query Scraping',
    operation: 'list',
    path: '/users/userB/cart',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '12. Comment Payload Exhaustion on Review Create',
    operation: 'create',
    path: '/reviews/rev2',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      uid: 'userA',
      productId: 'ballet-case-01',
      userName: '김*연',
      rating: 10,
      date: '2026.12.14',
      selectedColor: '핑크',
      selectedModel: 'iPhone 17 Pro',
      selectedType: '',
      comment: 'a'.repeat(600),
      isPublic: true,
    },
    expected: 'PERMISSION_DENIED',
  },
];
