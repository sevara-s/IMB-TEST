import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeMode = "light" | "dark" | "system";

interface UIState {
  sidebarOpen: boolean;
  theme: ThemeMode;

  toggleSidebar: () => void;
  openSidebar: () => void;
  closeSidebar: () => void;

  setTheme: (theme: ThemeMode) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarOpen: false,
      theme: "light",

      toggleSidebar: () =>
        set((s) => ({ sidebarOpen: !s.sidebarOpen })),

      openSidebar: () => set(() => ({ sidebarOpen: true })),
      closeSidebar: () => set(() => ({ sidebarOpen: false })),

      setTheme: (theme) => set(() => ({ theme })),
    }),
    {
      name: "ui-store",
    }
  )
);
