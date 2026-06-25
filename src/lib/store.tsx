import { createContext, useContext, useReducer, ReactNode, useCallback } from "react";
import type { Product } from "./data";

// ─── Cart Types ───
export type CartItem = {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
};

type CartAction =
  | { type: "ADD"; product: Product; size: string; color: string }
  | { type: "REMOVE"; productId: number; size: string; color: string }
  | { type: "UPDATE_QTY"; productId: number; size: string; color: string; quantity: number }
  | { type: "CLEAR" };

function cartKey(item: { product: { id: number }; selectedSize: string; selectedColor: string }) {
  return `${item.product.id}-${item.selectedSize}-${item.selectedColor}`;
}

function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "ADD": {
      const key = `${action.product.id}-${action.size}-${action.color}`;
      const existing = state.find(i => cartKey(i) === key);
      if (existing) {
        return state.map(i => cartKey(i) === key ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...state, { product: action.product, quantity: 1, selectedSize: action.size, selectedColor: action.color }];
    }
    case "REMOVE":
      return state.filter(i => !(i.product.id === action.productId && i.selectedSize === action.size && i.selectedColor === action.color));
    case "UPDATE_QTY":
      return state.map(i =>
        i.product.id === action.productId && i.selectedSize === action.size && i.selectedColor === action.color
          ? { ...i, quantity: Math.max(1, action.quantity) }
          : i
      );
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

// ─── Wishlist Types ───
type WishlistAction =
  | { type: "TOGGLE"; productId: number }
  | { type: "REMOVE"; productId: number };

function wishlistReducer(state: number[], action: WishlistAction): number[] {
  switch (action.type) {
    case "TOGGLE":
      return state.includes(action.productId)
        ? state.filter(id => id !== action.productId)
        : [...state, action.productId];
    case "REMOVE":
      return state.filter(id => id !== action.productId);
    default:
      return state;
  }
}

// ─── Context ───
type StoreContextType = {
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, size: string, color: string) => void;
  removeFromCart: (productId: number, size: string, color: string) => void;
  updateQuantity: (productId: number, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;

  // Wishlist
  wishlist: number[];
  toggleWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
  wishlistCount: number;

  // UI state
  cartSidebarOpen: boolean;
  setCartSidebarOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
};

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, dispatchCart] = useReducer(cartReducer, []);
  const [wishlist, dispatchWishlist] = useReducer(wishlistReducer, []);
  const [cartSidebarOpen, setCartSidebarOpen] = useReducer((_: boolean, v: boolean) => v, false);
  const [searchOpen, setSearchOpen] = useReducer((_: boolean, v: boolean) => v, false);

  const addToCart = useCallback((product: Product, size: string, color: string) => {
    dispatchCart({ type: "ADD", product, size, color });
    setCartSidebarOpen(true);
  }, []);

  const removeFromCart = useCallback((productId: number, size: string, color: string) => {
    dispatchCart({ type: "REMOVE", productId, size, color });
  }, []);

  const updateQuantity = useCallback((productId: number, size: string, color: string, quantity: number) => {
    dispatchCart({ type: "UPDATE_QTY", productId, size, color, quantity });
  }, []);

  const clearCart = useCallback(() => dispatchCart({ type: "CLEAR" }), []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const toggleWishlist = useCallback((productId: number) => {
    dispatchWishlist({ type: "TOGGLE", productId });
  }, []);

  const isInWishlist = useCallback((productId: number) => {
    return wishlist.includes(productId);
  }, [wishlist]);

  const wishlistCount = wishlist.length;

  return (
    <StoreContext.Provider value={{
      cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal,
      wishlist, toggleWishlist, isInWishlist, wishlistCount,
      cartSidebarOpen, setCartSidebarOpen, searchOpen, setSearchOpen,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
