import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Request } from "@/types";

export type LocalRequest = Request & { type: "request"; timestamp: number };

interface OfflineStore {
  requests: LocalRequest[];

  addRequest: (req: LocalRequest) => void;
  removeRequest: (id: string) => void;
  updateRequest: (id: string, updates: Partial<Request>) => void;
  clearRequests: () => void;
}

/**
 * Requests created while signed out or offline. They live in localStorage and
 * are pushed to Convex once the user is signed in and online.
 */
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
          requests: state.requests.filter((r) => r._id !== id),
        })),

      updateRequest: (id, updates) =>
        set((state) => ({
          requests: state.requests.map((r) =>
            r._id === id
              ? { ...r, ...updates, _id: r._id, type: "request" }
              : r,
          ),
        })),

      clearRequests: () => set({ requests: [] }),
    }),
    {
      name: "offline-requests", // localStorage key
      version: 1,
      // v0 stored requests under `id` instead of `_id`.
      migrate: (persisted) => {
        const state = persisted as { requests?: Record<string, unknown>[] };
        return {
          requests: (state?.requests ?? []).map((r) => ({
            ...r,
            _id: (r._id as string) ?? `local-${r.id as string}`,
          })),
        } as unknown as OfflineStore;
      },
    },
  ),
);
