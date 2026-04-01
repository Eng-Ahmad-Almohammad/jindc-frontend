export type PermissionCode =
  | "calendar_events.calendarevent.write_calendarevent"
  | "config.populationglobalvariables.read_populationglobalvariables"
  | "config.populationglobalvariables.write_populationglobalvariables"
  | "cms.serviceinstruction.write_serviceinstruction"
  | "cms.faq.write_faq"
  | "cms.righttoaccessinformation.write_righttoaccessinformation"
  | "cms.policypage.write_policypage"
  | "cms.contactus.write_contactus"
  | "cms.socialmedia.write_socialmedia"
  | "cms.helpcenter.write_helpcenter"
  | "cms.platform.write_platform"
  | "cms.feedback.read_feedback"
  | "cms.feedback.write_feedback"
  | "identity.user_role.write_user_role"
  | "identity.user.read_user"
  | "identity.role.read_role"
  | "identity.role.write_role"
  | "identity.role_permission.write_role_permission"
  | "identity.permission.read_permission"
  | "content.contentnode.read_contentnode"
  | "content.contentnode.write_contentnode"
  | "kpi.kpi.read_kpi"
  | "kpi.kpi.write_kpi"
  | "kpi.kpiwithtrends.write_kpiwithtrends"
  | "kpi.kpiwithtrends.read_kpiwithtrends"
  | "superset_integration.chart.read_superset_chart"
  | "superset_integration.dataset.read_dataset"
  | "superset_integration.dataset.write_dataset"
  | "superset_integration.dashboard.read_dashboard"
  | "superset_integration.dashboard.write_dashboard"
  | "applications.directorate.read_directorate"
  | "applications.directorate.write_directorate"
  | "applications.department.read_department"
  | "applications.department.write_department"
  | "audit.auditlog.read_auditlog"
  | "workflow.workflow.read_workflow"
  | "workflow.workflowinstance.reopen_workflowinstance"
  | "workflow.workflowinstance.read_workflowinstance"
  | "workflow.workflowstepdeadlineconfig.write_workflowstepdeadlineconfig"
  | "workflow.workflowstepdeadlineconfig.export_workflowstepdeadlineconfig"
  | "applications.external_entity_excel.read_externalentityexcelapplication"
  | "applications.external_entity_excel.write_externalentityexcelapplication"

  // ! ============= not done yet ==============
  | "cms.feedback.export_feedback";

export interface Permission {
  id?: string;
  code?: PermissionCode;
  description_en?: string;
  description_ar?: string;
  group_name_ar?: string;
  group_name_en?: string;
  app?: string;
  model?: string;
  action?: string;
  role_count?: number;
  implies_permission_code?: string | null;
  created_at?: string;
  source?: string[];
}

export type PermissionsMatrix = Record<PermissionCode, boolean>;
