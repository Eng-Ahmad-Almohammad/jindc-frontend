import { PreservedKeys } from "@workspace/constants";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface MapStoreState {
  selectedGovernorateId: string;
  setSelectedGovernorateId: (value: string) => void;
  selectedDistrictId: string;
  setSelectedDistrictId: (value: string) => void;
  clearSelectedGovernorateTrigger: boolean;
  toggleClearSelectedGovernorateTrigger: () => void;
  isHydrated: boolean;
  setIsHydrated: (value: boolean) => void;
}

const getInitialState = (set: {
  (state: MapStoreState | ((state: MapStoreState) => MapStoreState)): void;
}): MapStoreState => ({
  selectedGovernorateId: "none",
  setSelectedGovernorateId: (selectedGovernorateId) => {
    set((state) => ({ ...state, selectedGovernorateId }));
  },
  selectedDistrictId: "none",
  setSelectedDistrictId: (selectedDistrictId) => {
    set((state) => ({ ...state, selectedDistrictId }));
  },
  clearSelectedGovernorateTrigger: false,
  toggleClearSelectedGovernorateTrigger: () => {
    set((state) => ({
      ...state,
      clearSelectedGovernorateTrigger: !state.clearSelectedGovernorateTrigger,
    }));
  },
  isHydrated: false,
  setIsHydrated: (isHydrated) => {
    set((state) => ({ ...state, isHydrated }));
  },
});

export const useMapStore = create<MapStoreState>()(
  persist((set) => getInitialState(set), {
    name: PreservedKeys.MAP_STORAGE_KEY,
    storage: createJSONStorage(() => localStorage),
    partialize: () => ({}),
    onRehydrateStorage: () => (state) => {
      if (state) {
        state.setIsHydrated(true); // This will be called when the persisted state is hydrated
      }
    },
  }),
);
