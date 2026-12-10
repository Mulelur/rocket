import { create } from "zustand";

interface AppStatusState {
  /** True when the browser has a connection AND Convex has authenticated the user. */
  isOnline: boolean;
  hasInternet: boolean;
  isSignedIn: boolean;

  setInternet: (status: boolean) => void;
  setSignedIn: (status: boolean) => void;
}

// Not persisted on purpose: a stale "online" flag from a previous session made
// the app call Convex mutations before authentication was ready.
export const useAppStatusStore = create<AppStatusState>()((set) => ({
  isOnline: false,
  hasInternet: true,
  isSignedIn: false,

  setInternet: (hasInternet) =>
    set((s) => ({ hasInternet, isOnline: hasInternet && s.isSignedIn })),

  setSignedIn: (isSignedIn) =>
    set((s) => ({ isSignedIn, isOnline: s.hasInternet && isSignedIn })),
}));
