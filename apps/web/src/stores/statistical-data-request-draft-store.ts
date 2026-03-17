import { PreservedKeys } from "@workspace/constants";
import type { StatisticalDataRequestSchema } from "@/schemas";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface StatisticalDataRequestDraftStoreState {
  draft: Partial<StatisticalDataRequestSchema>;
  currentStep: number;
  setDraft: (data: Partial<StatisticalDataRequestSchema>) => void;
  setCurrentStep: (step: number | ((prev: number) => number)) => void;
  clearDraft: () => void;
  isHydrated: boolean;
  setIsHydrated: (value: boolean) => void;
}

const getInitialState = (set: {
  (
    state:
      | StatisticalDataRequestDraftStoreState
      | ((state: StatisticalDataRequestDraftStoreState) => StatisticalDataRequestDraftStoreState),
  ): void;
}): StatisticalDataRequestDraftStoreState => ({
  draft: {},
  currentStep: 1,
  setDraft: (draft) => {
    set((state) => ({ ...state, draft }));
  },
  setCurrentStep: (step) => {
    set((state) => ({
      ...state,
      currentStep: typeof step === "function" ? step(state.currentStep) : step,
    }));
  },
  clearDraft: () => {
    set((state) => ({ ...state, draft: {}, currentStep: 1 }));
  },
  isHydrated: false,
  setIsHydrated: (isHydrated) => {
    set((state) => ({ ...state, isHydrated }));
  },
});

export const useStatisticalDataRequestDraftStore =
  create<StatisticalDataRequestDraftStoreState>()(
    persist((set) => getInitialState(set), {
      name: PreservedKeys.STATISTICAL_DATA_REQUEST_DRAFT_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        draft: state.draft,
        currentStep: state.currentStep,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.setIsHydrated(true);
        }
      },
    }),
  );
