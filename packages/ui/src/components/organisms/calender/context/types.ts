import { Dispatch, SetStateAction } from "react";

export type CalendarContextValue = {
  deletionIsOpen: boolean;
  deletionEventId: string | null;
  setDeletionIsOpen: Dispatch<SetStateAction<boolean>>;
  setDeletionEventId: Dispatch<SetStateAction<string | null>>;
  baseBackendApi: string;
  isAddEventModalOpen: boolean;
  setIsAddEventModalOpen: Dispatch<SetStateAction<boolean>>;
  selectedDateForAdd: string;
  setSelectedDateForAdd: Dispatch<SetStateAction<string>>;
};

export type CalendarProviderProps = {
  children: React.ReactNode;
  baseBackendApi: string;
};
