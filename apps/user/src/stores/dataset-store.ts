import { CreateDatasetSchema } from "@/schemas";
import { PreservedKeys } from "@workspace/constants";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface DatasetStoreState {
  datasetDraft: Partial<CreateDatasetSchema>;
  appendToDatasetDraft: (data: Partial<CreateDatasetSchema>) => void;
  removeFromDatasetDraft: (id: string) => void;
  clearDatasetDraft: () => void;
  abortDatasetCreation: () => void;
  setDatasetDraft: (data: Partial<CreateDatasetSchema>) => void;
  href?: string;
  setHref: (href?: string) => void;
  isNodeLocked: boolean;
  setIsNodeLocked: (value: boolean) => void;
  isSafeToNavigate: boolean;
  setIsSafeToNavigate: (value: boolean) => void;
  isHydrated: boolean;
  setIsHydrated: (value: boolean) => void;
}

const getInitialState = (set: {
  (
    state:
      | DatasetStoreState
      | ((state: DatasetStoreState) => DatasetStoreState),
  ): void;
}): DatasetStoreState => ({
  href: undefined,
  datasetDraft: {},
  isNodeLocked: false,
  setIsNodeLocked: (isNodeLocked) => {
    set((state) => ({
      ...state,
      isNodeLocked,
    }));
  },
  setHref: (href) => {
    set((state) => ({
      ...state,
      href,
    }));
  },
  appendToDatasetDraft: (datasetDraft) => {
    set((state) => ({
      ...state,
      datasetDraft: { ...state.datasetDraft, ...datasetDraft },
    }));
  },
  removeFromDatasetDraft: (id) => {
    set((state) => ({
      ...state,
      datasetDraft: { ...state.datasetDraft, [id]: undefined },
    }));
  },
  clearDatasetDraft: () => {
    set((state) => ({
      ...state,
      datasetDraft: {},
    }));
  },
  setDatasetDraft: (datasetDraft) => {
    set((state) => ({
      ...state,
      datasetDraft,
    }));
  },
  abortDatasetCreation: () => {
    set((state) => ({
      ...state,
      datasetDraft: {},
      isNodeLocked: false,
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
});

export const useDatasetStore = create<DatasetStoreState>()(
  persist((set) => getInitialState(set), {
    name: PreservedKeys.DATASET_STORAGE_KEY,
    storage: createJSONStorage(() => localStorage),
    onRehydrateStorage: () => (state) => {
      if (state) {
        state.setIsHydrated(true); // This will be called when the persisted state is hydrated
      }
    },
  }),
);
