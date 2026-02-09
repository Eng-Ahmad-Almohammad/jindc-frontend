import { PreservedKeys } from "@workspace/constants";
import { AuthUser, PermissionsMatrix } from "@workspace/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface AuthStoreState {
  user: AuthUser | null;
  setUser: (user: AuthUser) => void;
  permissionsMatrix: Partial<PermissionsMatrix> | null;
  setPermissionsMatrix: (permissionsMatrix: Partial<PermissionsMatrix>) => void;
  isHydrated: boolean;
  setIsHydrated: (value: boolean) => void;
}

const getInitialState = (set: {
  (state: AuthStoreState | ((state: AuthStoreState) => AuthStoreState)): void;
}): AuthStoreState => ({
  user: null,
  setUser: (user) => {
    set((state) => ({ ...state, user }));
  },
  permissionsMatrix: null,
  setPermissionsMatrix: (permissionsMatrix) => {
    set((state) => ({ ...state, permissionsMatrix }));
  },
  isHydrated: false,
  setIsHydrated: (isHydrated) => {
    set((state) => ({ ...state, isHydrated }));
  },
});

export const useAuthStore = create<AuthStoreState>()(
  persist((set) => getInitialState(set), {
    name: PreservedKeys.AUTH_STORAGE_KEY,
    storage: createJSONStorage(() => localStorage),
    onRehydrateStorage: () => (state) => {
      if (state) {
        state.setIsHydrated(true); // This will be called when the persisted state is hydrated
      }
    },
  }),
);
