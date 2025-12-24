import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: number;
  productId: number;
  name: string;
  barcode?: string;
  sku?: string;
  price: number;
  quantity: number;
  discount: number;
  subtotal: number;
}

export interface CartState {
  items: CartItem[];
  customerId: number | null;
  customerName: string | null;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paid: number;
  change: number;
  paymentMethod: 'cash' | 'qris' | 'transfer' | 'card' | null;
  notes: string;

  // Actions
  addItem: (item: Omit<CartItem, 'subtotal'>) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
  setCustomer: (customerId: number | null, customerName: string | null) => void;
  setDiscount: (discount: number) => void;
  setPaid: (paid: number) => void;
  setPaymentMethod: (method: 'cash' | 'qris' | 'transfer' | 'card' | null) => void;
  setNotes: (notes: string) => void;
  calculateTotals: (taxRate?: number) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      customerId: null,
      customerName: null,
      subtotal: 0,
      tax: 0,
      discount: 0,
      total: 0,
      paid: 0,
      change: 0,
      paymentMethod: null,
      notes: '',

      addItem: (item) => {
        const items = get().items;
        const existingItemIndex = items.findIndex((i) => i.productId === item.productId);

        let newItems;
        if (existingItemIndex >= 0) {
          newItems = items.map((i, index) =>
            index === existingItemIndex
              ? {
                  ...i,
                  quantity: i.quantity + item.quantity,
                  subtotal: (i.quantity + item.quantity) * i.price,
                }
              : i
          );
        } else {
          newItems = [...items, { ...item, subtotal: item.quantity * item.price }];
        }

        get().calculateTotals();
        set({ items: newItems });
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        const items = get().items.map((item) =>
          item.productId === productId
            ? { ...item, quantity, subtotal: quantity * item.price }
            : item
        );

        get().calculateTotals();
        set({ items });
      },

      removeItem: (productId) => {
        const items = get().items.filter((item) => item.productId !== productId);
        get().calculateTotals();
        set({ items });
      },

      clearCart: () => {
        set({
          items: [],
          customerId: null,
          customerName: null,
          subtotal: 0,
          tax: 0,
          discount: 0,
          total: 0,
          paid: 0,
          change: 0,
          paymentMethod: null,
          notes: '',
        });
      },

      setCustomer: (customerId, customerName) => {
        set({ customerId, customerName });
      },

      setDiscount: (discount) => {
        set({ discount });
        get().calculateTotals();
      },

      setPaid: (paid) => {
        set({ paid, change: paid - get().total });
      },

      setPaymentMethod: (method) => {
        set({ paymentMethod: method });
      },

      setNotes: (notes) => {
        set({ notes });
      },

      calculateTotals: (taxRate = 0.11) => {
        const items = get().items;
        const discount = get().discount;

        const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
        const tax = subtotal * taxRate;
        const total = subtotal + tax - discount;

        set({
          subtotal,
          tax,
          total,
          change: get().paid - total,
        });
      },
    }),
    {
      name: 'pos-cart-storage',
    }
  )
);
