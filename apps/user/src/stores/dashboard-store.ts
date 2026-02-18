import { CreateDashboardSchema } from "@/schemas";
import { PreservedKeys } from "@workspace/constants";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface DashboardStoreState {
  dashboardDraft: Partial<CreateDashboardSchema>;
  appendToDashboardDraft: (data: Partial<CreateDashboardSchema>) => void;
  removeFromDashboardDraft: (id: string) => void;
  clearDashboardDraft: () => void;
  setDashboardDraft: (data: Partial<CreateDashboardSchema>) => void;
  isSafeToNavigate: boolean;
  setIsSafeToNavigate: (value: boolean) => void;
  isHydrated: boolean;
  setIsHydrated: (value: boolean) => void;
  href?: string;
  setHref: (href?: string) => void;
}

const getInitialState = (set: {
  (
    state:
      | DashboardStoreState
      | ((state: DashboardStoreState) => DashboardStoreState),
  ): void;
}): DashboardStoreState => ({
  dashboardDraft: {},
  href: undefined,
  setHref: (href) => {
    set((state) => ({
      ...state,
      href,
    }));
  },
  appendToDashboardDraft: (dashboardDraft) => {
    set((state) => ({
      ...state,
      dashboardDraft: { ...state.dashboardDraft, ...dashboardDraft },
    }));
  },
  removeFromDashboardDraft: (id) => {
    set((state) => ({
      ...state,
      dashboardDraft: { ...state.dashboardDraft, [id]: undefined },
    }));
  },
  clearDashboardDraft: () => {
    set((state) => ({
      ...state,
      dashboardDraft: {},
      href: undefined,
      isSafeToNavigate: false,
    }));
  },
  setDashboardDraft: (dashboardDraft) => {
    set((state) => ({
      ...state,
      dashboardDraft,
    }));
  },
  isSafeToNavigate: false,
  setIsSafeToNavigate: (isSafeToNavigate) => {
    set((state) => ({ ...state, isSafeToNavigate }));
  },
  isHydrated: false,
  setIsHydrated: (isHydrated) => {
    set((state) => ({ ...state, isHydrated }));
  },
});

export const useDashboardStore = create<DashboardStoreState>()(
  persist((set) => getInitialState(set), {
    name: PreservedKeys.DASHBOARD_STORAGE_KEY,
    storage: createJSONStorage(() => localStorage),
    onRehydrateStorage: () => (state) => {
      if (state) {
        state.setIsHydrated(true); // This will be called when the persisted state is hydrated
      }
    },
  }),
);
