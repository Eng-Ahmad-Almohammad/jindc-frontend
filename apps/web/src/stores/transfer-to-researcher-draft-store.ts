import type { TransferToResearcherSchema } from "@/schemas";
import { create } from "zustand";

export interface TransferToResearcherDraftStoreState {
  draft: Partial<TransferToResearcherSchema>;
  currentStep: number;
  setDraft: (data: Partial<TransferToResearcherSchema>) => void;
  setCurrentStep: (step: number | ((prev: number) => number)) => void;
  clearDraft: () => void;
  isHydrated: boolean;
}

const getInitialState = (set: {
  (
    state:
      | TransferToResearcherDraftStoreState
      | ((state: TransferToResearcherDraftStoreState) => TransferToResearcherDraftStoreState),
  ): void;
}): TransferToResearcherDraftStoreState => ({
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

export const useTransferToResearcherDraftStore =
  create<TransferToResearcherDraftStoreState>()((set) => getInitialState(set));
