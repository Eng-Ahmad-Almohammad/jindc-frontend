export type Region = {
  id: string;
  name_en: string;
  name_ar: string;
  description_en?: string | null;
  description_ar?: string | null;
  created_at: string;
  updated_at: string;
};

export type District = {
  id: string;
  name_en: string;
  name_ar: string;
  description_en?: string | null;
  description_ar?: string | null;
  governorate: string;
  created_at: string;
  updated_at: string;
};

export type NearestGovernorate = {
  id: string;
  name_en: string;
  name_ar: string;
  code: string;
};

export type Governorate = {
  id?: string;
  name_en?: string;
  name_ar?: string;
  description_en?: string | null;
  description_ar?: string | null;
  code?: string;
  area?: number;
  number_of_population_in_end_of_year?: number;
  growth_rate_of_population?: number;
  region?: Region;
  districts?: District[];
  nearest_governorates?: NearestGovernorate[];
  created_at?: string;
  updated_at?: string;
  parent?: Governorate;
};
