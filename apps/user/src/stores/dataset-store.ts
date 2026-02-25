import { CreateDatasetSchema } from "@/schemas";
import { PreservedKeys } from "@workspace/constants";
import { Dataset } from "@workspace/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface DatasetStoreState {
  datasetDraft: Partial<CreateDatasetSchema>;
  appendToDatasetDraft: (data: Partial<CreateDatasetSchema>) => void;
  removeFromDatasetDraft: (id: string) => void;
  clearDatasetDraft: () => void;
  setDatasetDraft: (data: Partial<CreateDatasetSchema>) => void;
  href?: string;
  setHref: (href?: string) => void;
  isNodeLocked: boolean;
  setIsNodeLocked: (value: boolean) => void;
  isSafeToNavigate: boolean;
  setIsSafeToNavigate: (value: boolean) => void;
  isHydrated: boolean;
  setIsHydrated: (value: boolean) => void;
  selectedDataset: Dataset | null;
  setSelectedDataset: (dataset: Dataset | null) => void;
  isEditModalOpen: boolean;
  setIsEditModalOpen: (value: boolean) => void;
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
      isNodeLocked: false,
      href: undefined,
      isSafeToNavigate: false,
    }));
  },
  setDatasetDraft: (datasetDraft) => {
    set((state) => ({
      ...state,
      datasetDraft,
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
  selectedDataset: null,
  setSelectedDataset: (selectedDataset) => {
    set((state) => ({ ...state, selectedDataset }));
  },
  isEditModalOpen: false,
  setIsEditModalOpen: (isEditModalOpen) => {
    set((state) => ({ ...state, isEditModalOpen }));
  },
});

export const useDatasetStore = create<DatasetStoreState>()(
  persist((set) => getInitialState(set), {
    name: PreservedKeys.DATASET_STORAGE_KEY,
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => ({
      datasetDraft: state.datasetDraft,
      isNodeLocked: state.isNodeLocked,
      href: state.href,
      isSafeToNavigate: state.isSafeToNavigate,
      isHydrated: state.isHydrated,
    }),
    onRehydrateStorage: () => (state) => {
      if (state) {
        state.setIsHydrated(true);
      }
    },
  }),
);
