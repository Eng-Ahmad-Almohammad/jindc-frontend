export interface Permission {
  id?: string;
  code?: string;
  description_en?: string;
  description_ar?: string;
  app?: string;
  model?: string;
  action?: string;
  role_count?: number;
  implies_permission_code?: string | null;
  created_at?: string;
  source?: string[];
}

export interface User {
  id?: string;
  email?: string;
  full_name?: string;
  phone_number?: string;
  identity_number?: string;
  is_active?: boolean;
  roles?: Role[];
  effective_permissions?: Permission[];
  permissions_by_app?: Record<string, string[]>;
  role_count?: number;
  effective_permission_count?: number;
  created_at?: string;
}

export interface Role {
  id?: string;
  name?: string;
  description?: string;
  is_protected?: boolean;
  is_active?: boolean;
  one_user_only?: boolean;
  permission_count?: number;
  user_count?: number;
  permissions?: Permission[];
  users?: User[];
  created_at?: string;
  updated_at?: string;
}

export type PermissionTree = {
  [app: string]: { [model: string]: { [action: string]: Permission } };
};
