import { create } from 'zustand';

// Cart Store
export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  total: () => number;
}

export const useCart = create<CartState>((set, get) => ({
  items: [],
  addItem: (item) => set((state) => {
    const existingItem = state.items.find((i) => i.id === item.id);
    if (existingItem) {
      return {
        items: state.items.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
        ),
      };
    }
    return { items: [...state.items, item] };
  }),
  removeItem: (id) => set((state) => ({
    items: state.items.filter((i) => i.id !== id),
  })),
  updateQuantity: (id, quantity) => set((state) => ({
    items: state.items.map((i) =>
      i.id === id ? { ...i, quantity } : i
    ).filter((i) => i.quantity > 0),
  })),
  clearCart: () => set({ items: [] }),
  total: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
}));

// Wishlist Store
interface WishlistState {
  items: string[];
  addItem: (id: string) => void;
  removeItem: (id: string) => void;
  isInWishlist: (id: string) => boolean;
}

export const useWishlist = create<WishlistState>((set, get) => ({
  items: [],
  addItem: (id) => set((state) => 
    !state.items.includes(id) ? { items: [...state.items, id] } : state
  ),
  removeItem: (id) => set((state) => ({
    items: state.items.filter((i) => i !== id),
  })),
  isInWishlist: (id) => get().items.includes(id),
}));

// Theme Store
interface ThemeState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
}

export const useTheme = create<ThemeState>((set) => ({
  theme: 'light',
  toggleTheme: () => set((state) => ({
    theme: state.theme === 'light' ? 'dark' : 'light',
  })),
  setTheme: (theme) => set({ theme }),
}));

// Filter Store
interface FilterState {
  category: string;
  priceRange: [number, number];
  search: string;
  setCategory: (category: string) => void;
  setPriceRange: (range: [number, number]) => void;
  setSearch: (search: string) => void;
  reset: () => void;
}

export const useFilters = create<FilterState>((set) => ({
  category: 'All Products',
  priceRange: [0, 10000],
  search: '',
  setCategory: (category) => set({ category }),
  setPriceRange: (range) => set({ priceRange: range }),
  setSearch: (search) => set({ search }),
  reset: () => set({
    category: 'All Products',
    priceRange: [0, 10000],
    search: '',
  }),
}));
