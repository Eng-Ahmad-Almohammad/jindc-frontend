import { PreservedKeys } from "@workspace/constants";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface SearchStoreState {
  isSearchSuggestionsOpen: boolean;
  setIsSearchSuggestionsOpen: (value: boolean) => void;
  isHydrated: boolean;
  setIsHydrated: (value: boolean) => void;
}

const getInitialState = (set: {
  (
    state: SearchStoreState | ((state: SearchStoreState) => SearchStoreState),
  ): void;
}): SearchStoreState => ({
  isSearchSuggestionsOpen: false,
  setIsSearchSuggestionsOpen: (isSearchSuggestionsOpen) => {
    set((state) => ({ ...state, isSearchSuggestionsOpen }));
  },
  isHydrated: false,
  setIsHydrated: (isHydrated) => {
    set((state) => ({ ...state, isHydrated }));
  },
});

export const useSearchStore = create<SearchStoreState>()(
  persist((set) => getInitialState(set), {
    name: PreservedKeys.SEARCH_STORAGE_KEY,
    storage: createJSONStorage(() => localStorage),
    partialize: () => ({}),
    onRehydrateStorage: () => (state) => {
      if (state) {
        state.setIsHydrated(true); // This will be called when the persisted state is hydrated
      }
    },
  }),
);
