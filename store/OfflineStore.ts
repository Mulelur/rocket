import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Request {
  id: string;
  name: string;
  method: string;
  url: string;
  type: string;
  headers: any;
  body: any;
  timestamp: number;
}

interface OfflineStore {
  requests: Request[];

  addRequest: (req: Request) => void;
  removeRequest: (id: string) => void;
  updateRequest: (id: string, updates: any) => void;
  clearRequests: () => void;
}

export const useOfflineStore = create<OfflineStore>()(
  persist(
    (set) => ({
      requests: [],

      addRequest: (req) =>
        set((state) => ({
          requests: [req, ...state.requests],
        })),

      removeRequest: (id) =>
        set((state) => ({
          requests: state.requests.filter((r) => r.id !== id),
        })),

      updateRequest: (id: string, updates: any) =>
        set((state: any) => ({
          requests: state.requests.map((r: any) =>
            r._id === id ? { ...r, ...updates } : r,
          ),
        })),

      clearRequests: () => set({ requests: [] }),
    }),
    {
      name: "offline-requests", // localStorage key
    },
  ),
);
