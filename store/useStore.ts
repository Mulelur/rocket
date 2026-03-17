import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppStatusState {
  isOnline: boolean;
  hasInternet: boolean;
  isSignedIn: boolean;

  setInternet: (status: boolean) => void;
  setSignedIn: (status: boolean) => void;
  evaluateMode: () => void;
}

export const useAppStatusStore = create<AppStatusState>()(
  persist(
    (set, get) => ({
      isOnline: false,
      hasInternet: false,
      isSignedIn: false,

      setInternet: (status) => {
        set({ hasInternet: status });
        get().evaluateMode();
      },

      setSignedIn: (status) => {
        set({ isSignedIn: status });
        get().evaluateMode();
      },

      evaluateMode: () => {
        const { hasInternet, isSignedIn } = get();
        set({ isOnline: hasInternet && isSignedIn });
      },
    }),
    {
      name: "app-status", // saved in localStorage
    },
  ),
);
