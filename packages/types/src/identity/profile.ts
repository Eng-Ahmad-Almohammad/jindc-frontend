import { TopicFollow } from "../models/topics";

export type CurrentCitizenProfile = {
  id: string;
  email: string | null;
  full_name: string;
  phone_number: string | null;
  phone_country_code?: string | null;
  phone_national_number?: string | null;
  identity_number: string | null;
  birthdate: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  is_researcher: boolean;
};
export type UpdateCurrentCitizenPhoneRequest = {
  phone_number?: string;
  phone_country_code?: string;
  phone_national_number?: string;
};
export type ChangeCurrentCitizenPasswordRequest = {
  old_password: string;
  new_password: string;
};
export type DeleteCurrentCitizenAccountRequest = {
  password: string;
};
export type DeleteAccountForm = {
  password: string;
};
export type FollowingTableProps = {
  follows: TopicFollow[];
  onDeleteRequest: (id: string) => void;
  strings: { topicName: string; actions: string; emptyState: string };
  isLoading?: boolean;
};
