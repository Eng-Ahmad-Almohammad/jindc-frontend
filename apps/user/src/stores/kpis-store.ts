import { CreateKPISchema } from "@/schemas";
import { PreservedKeys } from "@workspace/constants";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface KPIsStoreState {
  kpiDraft: Partial<CreateKPISchema>;
  appendToKpiDraft: (data: Partial<CreateKPISchema>) => void;
  removeFromKpiDraft: (id: string) => void;
  clearKpiDraft: () => void;
  abortKpiCreation: () => void;
  setKpiDraft: (data: Partial<CreateKPISchema>) => void;
  isSafeToNavigate: boolean;
  setIsSafeToNavigate: (value: boolean) => void;
  isPlacementsLocked: boolean;
  setIsPlacementsLocked: (value: boolean) => void;
  href?: string;
  setHref: (href?: string) => void;
  isHydrated: boolean;
  setIsHydrated: (value: boolean) => void;
}

const getInitialState = (set: {
  (state: KPIsStoreState | ((state: KPIsStoreState) => KPIsStoreState)): void;
}): KPIsStoreState => ({
  kpiDraft: {},
  appendToKpiDraft: (kpiDraft) => {
    set((state) => ({
      ...state,
      kpiDraft: { ...state.kpiDraft, ...kpiDraft },
    }));
  },
  removeFromKpiDraft: (id) => {
    set((state) => ({
      ...state,
      kpiDraft: { ...state.kpiDraft, [id]: undefined },
    }));
  },
  clearKpiDraft: () => {
    set((state) => ({
      ...state,
      kpiDraft: {},
    }));
  },
  setKpiDraft: (kpiDraft) => {
    set((state) => ({
      ...state,
      kpiDraft,
    }));
  },
  abortKpiCreation: () => {
    set((state) => ({
      ...state,
      kpiDraft: {},
      isPlacementsLocked: false,
      href: undefined,
      isSafeToNavigate: false,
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
  isPlacementsLocked: false,
  setIsPlacementsLocked: (isPlacementsLocked) => {
    set((state) => ({ ...state, isPlacementsLocked }));
  },
  href: undefined,
  setHref: (href) => {
    set((state) => ({ ...state, href }));
  },
});

export const useKPIsStore = create<KPIsStoreState>()(
  persist((set) => getInitialState(set), {
    name: PreservedKeys.KPI_STORAGE_KEY,
    storage: createJSONStorage(() => localStorage),
    onRehydrateStorage: () => (state) => {
      if (state) {
        state.setIsHydrated(true); // This will be called when the persisted state is hydrated
      }
    },
  }),
);
