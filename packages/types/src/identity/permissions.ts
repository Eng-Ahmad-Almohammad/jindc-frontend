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

export type PermissionCode =
  | "superset_integration.chart.read_superset_chart"
  | "content.governorate.write_governorate"
  | "calendar_events.calendarevent.write_calendarevent" // !done
  | "config.populationglobalvariables.read_populationglobalvariables" // !done
  | "config.populationglobalvariables.write_populationglobalvariables" // !done
  | "kpi.kpi.read_kpi"
  | "kpi.kpiwithtrends.write_kpiwithtrends"
  | "kpi.kpiwithtrends.read_kpiwithtrends"
  | "kpi.kpi.write_kpi"
  | "identity.user_role.write_user_role" // !done
  | "identity.role.read_role" // !done
  | "identity.permission.read_permission" // !done
  | "identity.role_permission.write_role_permission" // !done
  | "identity.role.write_role" // !done
  | "identity.user.read_user" // !done
  | "cms.faq.write_faq" // !done
  | "cms.contactus.write_contactus" // !done
  | "cms.socialmedia.write_socialmedia" // !done
  | "cms.righttoaccessinformation.write_righttoaccessinformation" // !done
  | "cms.feedback.read_feedback"
  | "cms.feedback.export_feedback"
  | "cms.feedback.write_feedback"
  | "cms.helpcenter.write_helpcenter"
  | "cms.platform.write_platform"
  | "cms.policypage.write_policypage";

export type PermissionsMatrix = Record<PermissionCode, boolean>;
