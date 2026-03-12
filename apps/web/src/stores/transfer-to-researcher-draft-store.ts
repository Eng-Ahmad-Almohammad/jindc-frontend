import { PreservedKeys } from "@workspace/constants";
import type { TransferToResearcherSchema } from "@/schemas";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface TransferToResearcherDraftStoreState {
  draft: Partial<TransferToResearcherSchema>;
  currentStep: number;
  setDraft: (data: Partial<TransferToResearcherSchema>) => void;
  setCurrentStep: (step: number | ((prev: number) => number)) => void;
  clearDraft: () => void;
  isHydrated: boolean;
  setIsHydrated: (value: boolean) => void;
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
  isHydrated: false,
  setIsHydrated: (isHydrated) => {
    set((state) => ({ ...state, isHydrated }));
  },
});

export const useTransferToResearcherDraftStore =
  create<TransferToResearcherDraftStoreState>()(
    persist((set) => getInitialState(set), {
      name: PreservedKeys.TRANSFER_TO_RESEARCHER_DRAFT_STORAGE_KEY,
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
