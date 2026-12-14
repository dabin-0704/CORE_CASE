# CORE_CASE Firestore Security Specification

## 1. Data Invariants
1. A member's `public/profile` and `private/info` documents can only be created or modified by the authenticated owner whose verified UID matches `{userId}` (`request.auth.uid == userId`).
2. PII fields (`email`, `fullName`, consent flags) are strictly isolated inside `/users/{userId}/private/info` and are never readable by any user other than the owner.
3. Wishlist items (`/users/{userId}/wishlist/{productId}`), cart items (`/users/{userId}/cart/{cartItemId}`), and orders (`/users/{userId}/orders/{orderId}`) require verified authentication, owner path matching, matching `uid == request.auth.uid`, and server timestamps (`request.time`).
4. Orders are immutable after creation (cannot be modified or deleted by clients, locking status progression).
5. Reviews (`/reviews/{reviewId}`) must bind `uid == request.auth.uid`, enforce valid rating bounds (`1..5`), enforce `isPublic == true` for public reads, and allow deletion only by the original author.
6. Every document write validates exact required/allowed keys (`hasAll` + `hasOnly`), string length bounds, ID regex (`^[a-zA-Z0-9_\-]+$`), and server timestamps (`request.time`).

## 2. The "Dirty Dozen" Adversarial Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Profile Create**: Create `/users/userA/public/profile` with `request.auth == null`.
2. **Unverified Email Spoofing**: Create `/users/userA/private/info` where `request.auth.uid == 'userA'` but `email_verified == false`.
3. **Cross-Tenant PII Read**: `get` `/users/userB/private/info` while signed in as `userA`.
4. **Ghost Field / Shadow Update**: Update `/users/userA/public/profile` injecting `{ role: 'admin', nickname: 'test' }`.
5. **UID Hijacking on Review Create**: Create `/reviews/rev1` with `{ uid: 'victimUid', ... }` while signed in as `attackerUid`.
6. **Client-Forged Timestamp**: Create `/users/userA/wishlist/dot-case-01` with `createdAt` set to a past client date instead of `request.time`.
7. **Oversized ID Poisoning**: Create `/users/userA/wishlist/` with a 200-char or invalid-character document ID (`../../evil`).
8. **Type Poisoning on Cart Quantity**: Create `/users/userA/cart/item1` with `quantity: "999"` (string) or `quantity: 0` or `quantity: 100`.
9. **Immutable Field Mutation**: Update `/users/userA/private/info` attempting to change `email` or `createdAt` or `agreedTerms`.
10. **Order Tampering / Status Bypass**: Update `/users/userA/orders/CC-202612-1001` attempting to modify `grandTotal` or `status`.
11. **Unscoped List Query Scraping**: List `/users/userB/cart` while signed in as `userA`.
12. **Comment Payload Exhaustion**: Create `/reviews/rev2` with a 600-character comment (> 500 maxLength) or `rating: 10`.
