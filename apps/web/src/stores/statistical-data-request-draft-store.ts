import type { StatisticalDataRequestSchema } from "@/schemas";
import { create } from "zustand";

export interface StatisticalDataRequestDraftStoreState {
  draft: Partial<StatisticalDataRequestSchema>;
  currentStep: number;
  setDraft: (data: Partial<StatisticalDataRequestSchema>) => void;
  setCurrentStep: (step: number | ((prev: number) => number)) => void;
  clearDraft: () => void;
  isHydrated: boolean;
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
  isHydrated: true,
});

export const useStatisticalDataRequestDraftStore =
  create<StatisticalDataRequestDraftStoreState>()((set) => getInitialState(set));
