/**
 * Permission codes enum for user management filtering.
 * Source: UserPermission.code values from the API.
 */
export enum PermissionCode {
  KPI_READ_KPI = "kpi.kpi.read_kpi",
  KPI_WRITE_KPI = "kpi.kpi.write_kpi",
  KPI_WITH_TRENDS_READ = "kpi.kpiwithtrends.read_kpiwithtrends",
  CONTENT_TOPIC_READ = "content.topic.read_topic",
  CONTENT_TOPIC_WRITE = "content.topic.write_topic",
  CONTENT_SECTION_READ = "content.section.read_section",
  CMS_FEEDBACK_REPLY = "cms.feedback.reply_feedback",
}

/**
 * Role source enum for permission source display.
 * Source: UserPermission.source values (role names).
 */
export enum RoleSource {
  ADMINISTRATOR = "Administrator",
  CONTENT_MANAGER = "Content Manager",
}
