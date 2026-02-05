export interface Permission {
  id?: string;
  code?: PermissionCode;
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

export type PermissionApp =
  | "superset_integration"
  | "calendar_events"
  | "content"
  | "config"
  | "cms"
  | "identity"
  | "kpi";

export type PermissionModel =
  | "chart"
  | "calendarevent"
  | "governorate"
  | "populationglobalvariables"
  | "contactus"
  | "serviceinstruction"
  | "socialmedia"
  | "righttoaccessinformation"
  | "faq"
  | "user"
  | "role"
  | "role_permission"
  | "user_role"
  | "permission"
  | "kpi"
  | "kpiwithtrends";

export type PermissionActionModel =
  | "list_superset_charts"
  | "write_calendarevent"
  | "update_governorate"
  | "update_populationglobalvariables"
  | "create_populationglobalvariables"
  | "write_contactus"
  | "write_serviceinstruction"
  | "write_socialmedia"
  | "write_righttoaccessinformation"
  | "write_faq"
  | "read_user"
  | "read_role"
  | "write_role"
  | "write_role_permission"
  | "write_user_role"
  | "read_permission"
  | "update_kpi"
  | "create_kpi"
  | "delete_kpi"
  | "list_kpis"
  | "view_kpi"
  | "delete_kpiwithtrends"
  | "update_kpiwithtrends"
  | "create_kpiwithtrends"
  | "list_kpiwithtrends"
  | "view_kpiwithtrends";

export type PermissionCode =
  | "superset_integration.chart.list_superset_charts"
  | "content.governorate.update_governorate"
  | "calendar_events.calendarevent.write_calendarevent"
  | "config.populationglobalvariables.update_populationglobalvariables"
  | "config.populationglobalvariables.create_populationglobalvariables"
  | "cms.contactus.write_contactus"
  | "cms.serviceinstruction.write_serviceinstruction"
  | "cms.socialmedia.write_socialmedia"
  | "cms.righttoaccessinformation.write_righttoaccessinformation"
  | "cms.faq.write_faq"
  | "identity.user.read_user"
  | "identity.user_role.write_user_role"
  | "identity.permission.read_permission"
  | "identity.role.read_role"
  | "identity.role.write_role"
  | "identity.role_permission.write_role_permission"
  | "kpi.kpi.delete_kpi"
  | "kpi.kpi.update_kpi"
  | "kpi.kpi.create_kpi"
  | "kpi.kpi.view_kpi"
  | "kpi.kpi.list_kpis"
  | "kpi.kpiwithtrends.delete_kpiwithtrends"
  | "kpi.kpiwithtrends.update_kpiwithtrends"
  | "kpi.kpiwithtrends.create_kpiwithtrends"
  | "kpi.kpiwithtrends.list_kpiwithtrends"
  | "kpi.kpiwithtrends.view_kpiwithtrends";

export type PermissionsMatrix = Record<PermissionCode, boolean>;
