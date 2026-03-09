export type CitizenApplication = {
  id: string;
  type: string;
  status: string;
  created_at: string;
  updated_at?: string;
  [key: string]: unknown;
};

export type MyApplicationsParams = {
  search?: string;
  from_date?: string;
  to_date?: string;
};
