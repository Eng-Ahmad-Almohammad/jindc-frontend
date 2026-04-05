export type PermissionCode =
  // calendar events permissions
  | "calendar_events.calendarevent.write_calendarevent"
  // config permissions
  | "config.populationglobalvariables.read_populationglobalvariables"
  | "config.populationglobalvariables.write_populationglobalvariables"
  // cms permissions
  | "cms.feedback.read_feedback"
  | "cms.feedback.export_feedback"
  | "cms.feedback.write_feedback"
  | "cms.contactus.write_contactus"
  | "cms.policypage.write_policypage"
  | "cms.platform.write_platform"
  | "cms.socialmedia.write_socialmedia"
  | "cms.serviceinstruction.write_serviceinstruction"
  | "cms.faq.write_faq"
  | "cms.righttoaccessinformation.write_righttoaccessinformation"
  | "cms.helpcenter.write_helpcenter"
  // identity permissions
  | "identity.role.read_role"
  | "identity.role.write_role"
  | "identity.permission.read_permission"
  | "identity.user_role.write_user_role"
  | "identity.role_permission.write_role_permission"
  | "identity.user.read_user"
  // content permissions
  | "content.contentnode.read_contentnode"
  | "content.contentnode.write_contentnode"
  // kpi permissions
  | "kpi.kpi.read_kpi"
  | "kpi.kpi.write_kpi"
  | "kpi.kpiwithtrends.read_kpiwithtrends"
  | "kpi.kpiwithtrends.write_kpiwithtrends"
  // superset integration permissions
  | "superset_integration.dataset.read_dataset"
  | "superset_integration.dataset.write_dataset"
  | "superset_integration.dashboard.read_dashboard"
  | "superset_integration.dashboard.write_dashboard"
  // applications permissions
  | "applications.directorate.read_directorate"
  | "applications.directorate.write_directorate"
  | "applications.department.read_department"
  | "applications.department.write_department"
  | "applications.external_entity_excel.read_externalentityexcelapplication"
  | "applications.external_entity_excel.write_externalentityexcelapplication"
  // audit permissions
  | "audit.auditlog.read_auditlog"
  // workflow permissions
  | "workflow.workflowinstance.read_workflowinstance"
  | "workflow.workflowstepdeadlineconfig.write_workflowstepdeadlineconfig"
  | "workflow.workflow.read_workflow"
  | "workflow.workflowinstance.reopen_workflowinstance"
  | "workflow.workflowstepdeadlineconfig.export_workflowstepdeadlineconfig"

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
