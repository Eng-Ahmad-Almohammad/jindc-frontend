import { Directorate, Permission } from "@workspace/types";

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
  name_ar?: string;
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

export type LiaisonRole = {
  id: string;
  application_number: string;
  status: string;
  note: string;
  directorate: Directorate;
  liaison_officer_role: Role;
  template_files: File[];
  filled_files: File[];
  application_type: string;
  submitted_by: User;
  created_at: string;
  updated_at: string;
};

export type PermissionTree = {
  [app: string]: { [model: string]: { [action: string]: Permission } };
};
