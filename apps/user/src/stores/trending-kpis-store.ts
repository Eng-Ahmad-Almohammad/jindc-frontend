import { CreateTrendingKPISchema } from "@/schemas";
import { PreservedKeys } from "@workspace/constants";
import { TrendingKpi } from "@workspace/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface TrendingKPIsStoreState {
  trendingKpiDraft: Partial<CreateTrendingKPISchema>;
  appendToTrendingKpiDraft: (data: Partial<CreateTrendingKPISchema>) => void;
  removeFromTrendingKpiDraft: (id: string) => void;
  clearTrendingKpiDraft: () => void;
  abortTrendingKpiCreation: () => void;
  setTrendingKpiDraft: (data: Partial<CreateTrendingKPISchema>) => void;
  isSafeToNavigate: boolean;
  setIsSafeToNavigate: (value: boolean) => void;
  isPlacementsLocked: boolean;
  setIsPlacementsLocked: (value: boolean) => void;
  href?: string;
  setHref: (href?: string) => void;
  isHydrated: boolean;
  setIsHydrated: (value: boolean) => void;
  selectedTrendingKpi: TrendingKpi | null;
  setSelectedTrendingKpi: (kpi: TrendingKpi | null) => void;
  isUpdateModalOpen: boolean;
  setIsUpdateModalOpen: (isUpdateModalOpen: boolean) => void;
  isDeleteModalOpen: boolean;
  setIsDeleteModalOpen: (isDeleteModalOpen: boolean) => void;
}

const getInitialState = (set: {
  (
    state:
      | TrendingKPIsStoreState
      | ((state: TrendingKPIsStoreState) => TrendingKPIsStoreState),
  ): void;
}): TrendingKPIsStoreState => ({
  trendingKpiDraft: {},
  appendToTrendingKpiDraft: (trendingKpiDraft) => {
    set((state) => ({
      ...state,
      trendingKpiDraft: { ...state.trendingKpiDraft, ...trendingKpiDraft },
    }));
  },
  removeFromTrendingKpiDraft: (id) => {
    set((state) => ({
      ...state,
      trendingKpiDraft: { ...state.trendingKpiDraft, [id]: undefined },
    }));
  },
  clearTrendingKpiDraft: () => {
    set((state) => ({
      ...state,
      trendingKpiDraft: {},
    }));
  },
  setTrendingKpiDraft: (trendingKpiDraft) => {
    set((state) => ({
      ...state,
      trendingKpiDraft,
    }));
  },
  abortTrendingKpiCreation: () => {
    set((state) => ({
      ...state,
      trendingKpiDraft: {},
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
  selectedTrendingKpi: null,
  setSelectedTrendingKpi: (selectedTrendingKpi) => {
    set((state) => ({ ...state, selectedTrendingKpi }));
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

export const useTrendingKPIsStore = create<TrendingKPIsStoreState>()(
  persist((set) => getInitialState(set), {
    name: PreservedKeys.TRENDING_KPI_STORAGE_KEY,
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => ({
      trendingKpiDraft: state.trendingKpiDraft,
      isSafeToNavigate: state.isSafeToNavigate,
      isPlacementsLocked: state.isPlacementsLocked,
      href: state.href,
      isHydrated: state.isHydrated,
    }),
    onRehydrateStorage: () => (state) => {
      if (state) {
        state.setIsHydrated(true);
      }
    },
  }),
);
