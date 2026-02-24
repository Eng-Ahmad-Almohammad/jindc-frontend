import { CreateKPISchema } from "@/schemas";
import { PreservedKeys } from "@workspace/constants";
import { KPI } from "@workspace/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface KPIsStoreState {
  kpiDraft: Partial<CreateKPISchema>;
  appendToKpiDraft: (data: Partial<CreateKPISchema>) => void;
  removeFromKpiDraft: (id: string) => void;
  clearKpiDraft: () => void;
  setKpiDraft: (data: Partial<CreateKPISchema>) => void;
  isSafeToNavigate: boolean;
  setIsSafeToNavigate: (value: boolean) => void;
  isPlacementsLocked: boolean;
  setIsPlacementsLocked: (value: boolean) => void;
  href?: string;
  setHref: (href?: string) => void;
  isHydrated: boolean;
  setIsHydrated: (value: boolean) => void;
  selectedKpi: KPI | null;
  setSelectedKpi: (kpi: KPI | null) => void;
  isUpdateModalOpen: boolean;
  setIsUpdateModalOpen: (isUpdateModalOpen: boolean) => void;
  isDeleteModalOpen: boolean;
  setIsDeleteModalOpen: (isDeleteModalOpen: boolean) => void;
  isKingdomDetailedKpi: boolean;
  setIsKingdomDetailedKpi: (isKingdomDetailedKpi: boolean) => void;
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
      isPlacementsLocked: false,
      href: undefined,
      isSafeToNavigate: false,
      isKingdomDetailedKpi: false,
    }));
  },
  setKpiDraft: (kpiDraft) => {
    set((state) => ({
      ...state,
      kpiDraft,
    }));
  },
  isKingdomDetailedKpi: false,
  setIsKingdomDetailedKpi: (isKingdomDetailedKpi) => {
    set((state) => ({ ...state, isKingdomDetailedKpi }));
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
  selectedKpi: null,
  setSelectedKpi: (kpi) => {
    set((state) => ({ ...state, selectedKpi: kpi }));
  },
  isUpdateModalOpen: false,
  setIsUpdateModalOpen: (isUpdateModalOpen) => {
    set((state) => ({ ...state, isUpdateModalOpen }));
  },
  isDeleteModalOpen: false,
  setIsDeleteModalOpen: (isDeleteModalOpen) => {
    set((state) => ({ ...state, isDeleteModalOpen }));
  },
});

export const useKPIsStore = create<KPIsStoreState>()(
  persist((set) => getInitialState(set), {
    name: PreservedKeys.KPI_STORAGE_KEY,
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => ({
      kpiDraft: state.kpiDraft,
      isSafeToNavigate: state.isSafeToNavigate,
      isPlacementsLocked: state.isPlacementsLocked,
      href: state.href,
      isHydrated: state.isHydrated,
    }),
    onRehydrateStorage: () => (state) => {
      if (state) {
        state.setIsHydrated(true); // This will be called when the persisted state is hydrated
      }
    },
  }),
);
