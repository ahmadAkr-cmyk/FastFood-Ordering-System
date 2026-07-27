import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MenuItem, Variant } from "@/data/menu.mock";

export type CartItem = {
  key: string;
  itemId: string;
  name: string;
  image: string;
  variantId: string;
  variantLabel: string;
  price: number;
  qty: number;
  category: string;
};

type State = {
  items: CartItem[];
  add: (item: MenuItem, variant: Variant, qty?: number) => void;
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
};

export const useCartStore = create<State>()(
  persist(
    (set) => ({
      items: [],
      add: (item, variant, qty = 1) =>
        set((s) => {
          const key = `${item.id}::${variant.id}`;
          const existing = s.items.find((i) => i.key === key);
          if (existing) return { items: s.items.map((i) => i.key === key ? { ...i, qty: i.qty + qty } : i) };
          return {
            items: [
              ...s.items,
              {
                key, itemId: item.id, name: item.name, image: item.image,
                variantId: variant.id, variantLabel: variant.label, price: variant.price,
                qty, category: item.category,
              },
            ],
          };
        }),
      remove: (key) => set((s) => ({ items: s.items.filter((i) => i.key !== key) })),
      setQty: (key, qty) => set((s) => ({
        items: qty <= 0 ? s.items.filter((i) => i.key !== key)
          : s.items.map((i) => i.key === key ? { ...i, qty } : i),
      })),
      clear: () => set({ items: [] }),
    }),
    { name: "gold-cart" },
  ),
);

export const cartSelectors = {
  subtotal: (s: { items: CartItem[] }) => s.items.reduce((a, b) => a + b.price * b.qty, 0),
  count: (s: { items: CartItem[] }) => s.items.reduce((a, b) => a + b.qty, 0),
  hasBeverage: (s: { items: CartItem[] }) => s.items.some((i) => i.category === "drinks" || i.category === "Cold Drink" || i.category.toLowerCase().includes("drink") || i.category.toLowerCase().includes("deal")),
  hasFood: (s: { items: CartItem[] }) => s.items.some((i) => i.category !== "drinks" && i.category !== "Cold Drink" && i.category !== "sauces" && !i.category.toLowerCase().includes("deal")),
};
