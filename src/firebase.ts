import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  collection,
  getDoc,
  getDocs,
  getDocFromServer,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  query,
  where,
  limit,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import {
  CartItem,
  MemberOrderSummary,
  MemberProfile,
  Product,
  ProductReview,
} from './types';

// Initialize Firebase App, Auth, and Firestore
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const db = firebaseConfig.firestoreDatabaseId
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

// Boot connection check per Firebase integration guidelines
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export { onAuthStateChanged };
export type { User };

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function logoutUser(): Promise<void> {
  await signOut(auth);
}

// Deterministic safe Firestore ID for Cart items (matches ^[a-zA-Z0-9_\-]+$)
export function toCartDocId(cartId: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < cartId.length; i++) {
    const ch = cartId.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const part1 = (h1 >>> 0).toString(36);
  const part2 = (h2 >>> 0).toString(36);
  return `cart_${part1}_${part2}`;
}

export interface LoadedMemberData {
  profile: MemberProfile | null;
  wishlistProductIds: string[];
  cartItems: {
    cartId: string;
    productId: string;
    selectedModel: string;
    selectedColorName: string;
    selectedType: string;
    quantity: number;
    unitPrice: number;
  }[];
  orders: MemberOrderSummary[];
}

function formatTimestampLabel(ts: unknown): string {
  if (ts instanceof Timestamp) {
    const d = ts.toDate();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}.${mm}.${dd}`;
  }
  return '최근 주문';
}

export async function loadMemberData(uid: string): Promise<LoadedMemberData> {
  const publicPath = `users/${uid}/public/profile`;
  const privatePath = `users/${uid}/private/info`;
  const wishlistPath = `users/${uid}/wishlist`;
  const cartPath = `users/${uid}/cart`;
  const ordersPath = `users/${uid}/orders`;

  let publicSnap;
  try {
    publicSnap = await getDoc(doc(db, 'users', uid, 'public', 'profile'));
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, publicPath);
  }

  let privateSnap;
  try {
    privateSnap = await getDoc(doc(db, 'users', uid, 'private', 'info'));
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, privatePath);
  }

  let profile: MemberProfile | null = null;
  if (publicSnap.exists() && privateSnap.exists()) {
    const pub = publicSnap.data();
    const priv = privateSnap.data();
    profile = {
      uid,
      email: String(priv.email || ''),
      fullName: String(priv.fullName || ''),
      nickname: String(pub.nickname || ''),
      favoriteCore:
        pub.favoriteCore === 'dot' ||
        pub.favoriteCore === 'angel' ||
        pub.favoriteCore === 'ballet'
          ? pub.favoriteCore
          : 'ballet',
      preferredDevice: String(pub.preferredDevice || 'iPhone 17 Pro'),
      agreedTerms: Boolean(priv.agreedTerms),
      marketingConsent: Boolean(priv.marketingConsent),
    };
  }

  let wishlistProductIds: string[] = [];
  try {
    const wQuery = query(
      collection(db, 'users', uid, 'wishlist'),
      where('uid', '==', uid),
      limit(50)
    );
    const wSnap = await getDocs(wQuery);
    wishlistProductIds = wSnap.docs
      .map((d) => String(d.data().productId || d.id))
      .filter(Boolean);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, wishlistPath);
  }

  let cartItems: LoadedMemberData['cartItems'] = [];
  try {
    const cQuery = query(
      collection(db, 'users', uid, 'cart'),
      where('uid', '==', uid),
      limit(50)
    );
    const cSnap = await getDocs(cQuery);
    cartItems = cSnap.docs.map((d) => {
      const data = d.data();
      return {
        cartId: String(data.cartId || d.id),
        productId: String(data.productId || ''),
        selectedModel: String(data.selectedModel || ''),
        selectedColorName: String(data.selectedColorName || ''),
        selectedType: String(data.selectedType || ''),
        quantity: Number(data.quantity || 1),
        unitPrice: Number(data.unitPrice || 10000),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, cartPath);
  }

  let orders: MemberOrderSummary[] = [];
  try {
    const oQuery = query(
      collection(db, 'users', uid, 'orders'),
      where('uid', '==', uid),
      limit(50)
    );
    const oSnap = await getDocs(oQuery);
    orders = oSnap.docs
      .map((d) => {
        const data = d.data();
        const tsSeconds =
          data.createdAt instanceof Timestamp ? data.createdAt.seconds : 0;
        return {
          tsSeconds,
          summary: {
            orderNumber: String(data.orderNumber || d.id),
            customerName: String(data.customerName || ''),
            customerEmail: String(data.customerEmail || ''),
            address: String(data.address || ''),
            grandTotal: Number(data.grandTotal || 0),
            itemCount: Number(data.itemCount || 1),
            status: 'ordered' as const,
            createdAtLabel: formatTimestampLabel(data.createdAt),
          },
        };
      })
      .sort((a, b) => b.tsSeconds - a.tsSeconds)
      .map((item) => item.summary);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, ordersPath);
  }

  return { profile, wishlistProductIds, cartItems, orders };
}

export async function saveMemberSignup(params: {
  uid: string;
  email: string;
  fullName: string;
  nickname: string;
  favoriteCore: 'dot' | 'angel' | 'ballet';
  preferredDevice: string;
  marketingConsent: boolean;
}): Promise<MemberProfile> {
  const {
    uid,
    email,
    fullName,
    nickname,
    favoriteCore,
    preferredDevice,
    marketingConsent,
  } = params;

  const cleanNickname = nickname.trim().slice(0, 40) || '코어멤버';
  const cleanFullName = fullName.trim().slice(0, 60) || cleanNickname;
  const cleanDevice = preferredDevice.trim().slice(0, 60) || 'iPhone 17 Pro';
  const cleanEmail = email.trim().slice(0, 120);

  const publicRef = doc(db, 'users', uid, 'public', 'profile');
  const privateRef = doc(db, 'users', uid, 'private', 'info');

  try {
    const existingPublic = await getDoc(publicRef);
    if (existingPublic.exists()) {
      await updateDoc(publicRef, {
        nickname: cleanNickname,
        favoriteCore,
        preferredDevice: cleanDevice,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(publicRef, {
        uid,
        nickname: cleanNickname,
        favoriteCore,
        preferredDevice: cleanDevice,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${uid}/public/profile`);
  }

  try {
    const existingPrivate = await getDoc(privateRef);
    if (existingPrivate.exists()) {
      await updateDoc(privateRef, {
        fullName: cleanFullName,
        marketingConsent: Boolean(marketingConsent),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(privateRef, {
        uid,
        email: cleanEmail,
        fullName: cleanFullName,
        agreedTerms: true,
        marketingConsent: Boolean(marketingConsent),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${uid}/private/info`);
  }

  return {
    uid,
    email: cleanEmail,
    fullName: cleanFullName,
    nickname: cleanNickname,
    favoriteCore,
    preferredDevice: cleanDevice,
    agreedTerms: true,
    marketingConsent: Boolean(marketingConsent),
  };
}

export async function updateMemberProfile(params: {
  uid: string;
  email: string;
  fullName: string;
  nickname: string;
  favoriteCore: 'dot' | 'angel' | 'ballet';
  preferredDevice: string;
  marketingConsent: boolean;
}): Promise<MemberProfile> {
  const {
    uid,
    email,
    fullName,
    nickname,
    favoriteCore,
    preferredDevice,
    marketingConsent,
  } = params;

  const cleanNickname = nickname.trim().slice(0, 40) || '코어멤버';
  const cleanFullName = fullName.trim().slice(0, 60) || cleanNickname;
  const cleanDevice = preferredDevice.trim().slice(0, 60) || 'iPhone 17 Pro';

  try {
    await updateDoc(doc(db, 'users', uid, 'public', 'profile'), {
      nickname: cleanNickname,
      favoriteCore,
      preferredDevice: cleanDevice,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}/public/profile`);
  }

  try {
    await updateDoc(doc(db, 'users', uid, 'private', 'info'), {
      fullName: cleanFullName,
      marketingConsent: Boolean(marketingConsent),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}/private/info`);
  }

  return {
    uid,
    email,
    fullName: cleanFullName,
    nickname: cleanNickname,
    favoriteCore,
    preferredDevice: cleanDevice,
    agreedTerms: true,
    marketingConsent: Boolean(marketingConsent),
  };
}

export async function syncWishlistToggle(
  uid: string,
  productId: string,
  shouldExist: boolean
): Promise<void> {
  const path = `users/${uid}/wishlist/${productId}`;
  const ref = doc(db, 'users', uid, 'wishlist', productId);
  try {
    if (shouldExist) {
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, {
          uid,
          productId,
          createdAt: serverTimestamp(),
        });
      }
    } else {
      await deleteDoc(ref);
    }
  } catch (error) {
    handleFirestoreError(
      error,
      shouldExist ? OperationType.CREATE : OperationType.DELETE,
      path
    );
  }
}

export async function syncCartUpsert(
  uid: string,
  item: CartItem
): Promise<void> {
  const docId = toCartDocId(item.cartId);
  const path = `users/${uid}/cart/${docId}`;
  const ref = doc(db, 'users', uid, 'cart', docId);
  const boundedQty = Math.min(20, Math.max(1, Math.round(item.quantity)));
  const boundedPrice = Math.min(500000, Math.max(1000, Math.round(item.unitPrice)));

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, {
        quantity: boundedQty,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        uid,
        cartId: item.cartId.slice(0, 160),
        productId: item.product.id.slice(0, 80),
        selectedModel: (item.selectedModel || '').slice(0, 60),
        selectedColorName: (item.selectedColor?.name || '').slice(0, 60),
        selectedType: (item.selectedType || '').slice(0, 80),
        quantity: boundedQty,
        unitPrice: boundedPrice,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function syncCartRemove(uid: string, cartId: string): Promise<void> {
  const docId = toCartDocId(cartId);
  const path = `users/${uid}/cart/${docId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'cart', docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function syncCartClear(
  uid: string,
  cartIds: string[]
): Promise<void> {
  for (const cartId of cartIds) {
    await syncCartRemove(uid, cartId);
  }
}

export async function saveMemberOrder(params: {
  uid: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  address: string;
  grandTotal: number;
  itemCount: number;
}): Promise<MemberOrderSummary> {
  const {
    uid,
    orderNumber,
    customerName,
    customerEmail,
    address,
    grandTotal,
    itemCount,
  } = params;
  const path = `users/${uid}/orders/${orderNumber}`;
  const boundedTotal = Math.min(10000000, Math.max(0, Math.round(grandTotal)));
  const boundedCount = Math.min(50, Math.max(1, Math.round(itemCount)));

  try {
    await setDoc(doc(db, 'users', uid, 'orders', orderNumber), {
      uid,
      orderNumber,
      customerName: customerName.trim().slice(0, 60) || '고객',
      customerEmail: customerEmail.trim().slice(0, 120),
      address: address.trim().slice(0, 200) || '배송지 정보 확인 중',
      grandTotal: boundedTotal,
      itemCount: boundedCount,
      status: 'ordered',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  const now = new Date();
  const createdAtLabel = `${now.getFullYear()}.${String(
    now.getMonth() + 1
  ).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;

  return {
    orderNumber,
    customerName: customerName.trim().slice(0, 60) || '고객',
    customerEmail: customerEmail.trim().slice(0, 120),
    address: address.trim().slice(0, 200) || '배송지 정보 확인 중',
    grandTotal: boundedTotal,
    itemCount: boundedCount,
    status: 'ordered',
    createdAtLabel,
  };
}

export async function savePublicReview(params: {
  uid: string;
  productId: string;
  userName: string;
  rating: number;
  date: string;
  selectedColor?: string;
  selectedModel?: string;
  selectedType?: string;
  comment: string;
}): Promise<ProductReview> {
  const path = 'reviews';
  const cleanUser = params.userName.trim().slice(0, 40) || '코어회원';
  const cleanRating = Math.min(5, Math.max(1, Math.round(params.rating)));
  const cleanComment = params.comment.trim().slice(0, 500);
  const cleanColor = (params.selectedColor || '').slice(0, 60);
  const cleanModel = (params.selectedModel || '').slice(0, 60);
  const cleanType = (params.selectedType || '').slice(0, 80);

  let createdId = `pr-cloud-${Date.now()}`;
  try {
    const docRef = await addDoc(collection(db, path), {
      uid: params.uid,
      productId: params.productId.slice(0, 80),
      userName: cleanUser,
      rating: cleanRating,
      date: params.date,
      selectedColor: cleanColor,
      selectedModel: cleanModel,
      selectedType: cleanType,
      comment: cleanComment,
      isPublic: true,
      createdAt: serverTimestamp(),
    });
    createdId = docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  return {
    id: createdId,
    uid: params.uid,
    productId: params.productId,
    userName: cleanUser,
    rating: cleanRating,
    date: params.date,
    selectedColor: cleanColor || undefined,
    selectedModel: cleanModel || undefined,
    selectedType: cleanType || undefined,
    comment: cleanComment,
  };
}

export async function loadPublicReviews(): Promise<ProductReview[]> {
  const path = 'reviews';
  try {
    const q = query(
      collection(db, path),
      where('isPublic', '==', true),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const tsSeconds =
          data.createdAt instanceof Timestamp ? data.createdAt.seconds : 0;
        return {
          tsSeconds,
          review: {
            id: d.id,
            uid: String(data.uid || ''),
            productId: String(data.productId || ''),
            userName: String(data.userName || '코어회원'),
            rating: Number(data.rating || 5),
            date: String(data.date || ''),
            selectedColor: data.selectedColor ? String(data.selectedColor) : undefined,
            selectedModel: data.selectedModel ? String(data.selectedModel) : undefined,
            selectedType: data.selectedType ? String(data.selectedType) : undefined,
            comment: String(data.comment || ''),
          } satisfies ProductReview,
        };
      })
      .sort((a, b) => b.tsSeconds - a.tsSeconds)
      .map((item) => item.review);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export function hydrateCartItemsFromCloud(
  cloudRows: LoadedMemberData['cartItems'],
  productsById: Record<string, Product>
): CartItem[] {
  const hydrated: CartItem[] = [];
  for (const row of cloudRows) {
    const product = productsById[row.productId];
    if (!product) continue;
    const matchedColor =
      product.colors.find((c) => c.name === row.selectedColorName) ||
      product.colors[0];
    hydrated.push({
      cartId: row.cartId,
      product,
      selectedModel: row.selectedModel,
      selectedColor: matchedColor,
      selectedType: row.selectedType || undefined,
      quantity: Math.max(1, row.quantity),
      unitPrice: row.unitPrice || product.price,
    });
  }
  return hydrated;
}
