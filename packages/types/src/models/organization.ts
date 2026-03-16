export type Directorate = {
  id?: string;
  name_ar?: string;
  name_en?: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
};

export type Department = {
  id?: string;
  directorate?: string;
  name_ar?: string;
  name_en?: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
};
