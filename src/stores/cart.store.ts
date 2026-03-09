import { create } from "zustand";

export interface CartItem {
    id: string;
    name: string;
    image: string;
    qty: number;
    price?: number;
}

interface CartStore {
    items: CartItem[];
    addItem: (payload: { id: string; name: string; image: string; qty: number; price?: number }) => void;
    setQty: (id: string, qty: number) => void;
    removeItem: (id: string) => void;
    clear: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
    items: [],
    addItem: ({ id, name, image, qty, price }) =>
        set((state) => {
            const existing = state.items.find((i) => i.id === id);
            if (existing) {
                return {
                    items: state.items.map((i) =>
                        i.id === id ? { ...i, qty: i.qty + qty } : i
                    ),
                };
            }
            return { items: [...state.items, { id, name, image, qty, price }] };
        }),
    setQty: (id, qty) =>
        set((state) => ({
            items: state.items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)),
        })),
    removeItem: (id) =>
        set((state) => ({
            items: state.items.filter((i) => i.id !== id),
        })),
    clear: () => set({ items: [] }),
}));
