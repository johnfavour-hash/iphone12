import { create } from "zustand";

interface UIStore {
    isSearchOpen: boolean;
    openSearch: () => void;
    closeSearch: () => void;
    toggleSearch: () => void;
    isLoginOpen: boolean;
    openLogin: () => void;
    closeLogin: () => void;
    toggleLogin: () => void;
    headerVariant: "light" | "dark";
    setHeaderVariant: (variant: "light" | "dark") => void;
}

export const useUIStore = create<UIStore>((set) => ({
    isSearchOpen: false,
    openSearch: () => set({ isSearchOpen: true }),
    closeSearch: () => set({ isSearchOpen: false }),
    toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
    isLoginOpen: false,
    openLogin: () => set({ isLoginOpen: true }),
    closeLogin: () => set({ isLoginOpen: false }),
    toggleLogin: () => set((state) => ({ isLoginOpen: !state.isLoginOpen })),
    headerVariant: "light",
    setHeaderVariant: (variant) => set({ headerVariant: variant }),
}));
