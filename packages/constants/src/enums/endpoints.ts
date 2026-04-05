/* eslint-disable @typescript-eslint/no-duplicate-enum-values */
export enum BackendEndpoints {
  // auth
  LOGIN_KEYCLOAK = "/auth/accounts/oidc/keycloak/login/",
  LOGIN_SANAD = "/auth/accounts/oidc/sanad/login/",
  LOGIN_EMAIL = "/auth/login/",
  REGISTER = "/auth/register/",
  CAPTCHA = "/auth/captcha/",
  VERIFY_OTP = "/auth/verify-otp/",
  RESEND_OTP = "/auth/resend-otp/",
  RESET_PASSWORD = "/auth/reset-password/",
  LOGOUT_KEYCLOAk = "/auth/keycloak/sso-logout/",
  LOGOUT = "/auth/logout/",
  REFRESH_TOKEN = "/auth/refresh/",
  GET_USER_INFO = "/auth/profile/",

  // auth user management
  GET_USERS = "/auth/users/",
  GET_USER_DETAILS = "/auth/users/USER_ID/",
  GET_CURRENT_USER_PROFILE = "/auth/profile/",
  UPDATE_USER_ROLES = "/auth/users/USER_ID/roles/",
  UPDATE_CURRENT_USER_PROFILE = "/auth/profile/update/",
  CHANGE_CURRENT_USER_PASSWORD = "/auth/profile/change-password/",
  DELETE_CURRENT_USER_ACCOUNT = "/auth/profile/delete/",

  GET_ROLES = "/auth/roles/",
  GET_ROLE_DETAILS = "/auth/roles/ROLE_ID/",
  CREATE_ROLE = "/auth/roles/",
  UPDATE_ROLE = "/auth/roles/ROLE_ID/",
  DELETE_ROLE = "/auth/roles/ROLE_ID/",
  ASSIGN_PERMISSIONS_TO_ROLE = "/auth/roles/ROLE_ID/permissions/",
  GET_PERMISSIONS_TREE = "/auth/permissions/tree/",
  ASSIGN_ROLE_TO_USERS = "/auth/roles/ROLE_ID/users/",

  // datasets
  GET_DATASETS = "/superset/datasets/",
  GET_AVAILABLE_DATASETS = "/superset/datasets/available/",
  GET_DATASET_DETAILS = "/superset/datasets/available/DATASET_ID/",
  GET_FLEXMONSTER_DATASET = "/superset/datasets/DATASET_ID/data/",
  CREATE_DATASET = "/superset/datasets/",
  DELETE_DATASET = "/superset/datasets/DATASET_ID/",
  UPDATE_DATASET = "/superset/datasets/DATASET_ID/",
  GET_DATASET = "/superset/datasets/DATASET_ID/",

  // datasets (admin)
  GET_DATASETS_ADMIN = "/superset/admin/datasets/",
  GET_AVAILABLE_DATASETS_ADMIN = "/superset/admin/datasets/available/",
  GET_DATASET_DETAILS_ADMIN = "/superset/admin/datasets/available/DATASET_ID/",
  CREATE_DATASET_ADMIN = "/superset/admin/datasets/",
  DELETE_DATASET_ADMIN = "/superset/admin/datasets/DATASET_ID/",
  UPDATE_DATASET_ADMIN = "/superset/admin/datasets/DATASET_ID/",

  // content
  GET_CONTENT = "/search/",
  GET_TOPICS_TREE = "/content/tree/",
  GET_TREE_RANGE = "/content/tree-range/",
  GET_GOVERNORATES = "/content/governorate/",
  GET_GOVERNORATE_BY_ID = "/content/governorate/GOV_ID/",
  UPDATE_GOVERNORATE = "/content/governorate/GOV_ID/",

  // trends
  GET_TRENDS = "/kpis/with-trends/public/topics/",
  GET_TREND_CHARTS = "/kpis/with-trends/public/topic-kpis/",
  GET_TREND_DETAILS = "/kpis/with-trends/public/CHART_ID/",

  // trends (admin)
  GET_TRENDS_ADMIN = "/kpis/with-trends/admin/topics/",
  GET_TREND_CHARTS_ADMIN = "/kpis/with-trends/admin/topic-kpis/",
  GET_TREND_DETAILS_ADMIN = "/kpis/with-trends/admin/CHART_ID/",

  // topics (public)
  GET_TOPIC_DETAILS = "/content/topics/TOPIC_ID/",
  GET_TOPICS = "/content/topics/",
  CREATE_TOPIC = "/content/topics/",
  UPDATE_TOPIC = "/content/topics/TOPIC_ID/",
  DELETE_TOPIC = "/content/topics/TOPIC_ID/",
  DELETE_TOPIC_FOLLOW = "/content/topics/TOPIC_ID/follow/",
  POST_TOPIC_FOLLOW = "/content/topics/TOPIC_ID/follow/",

  GET_TOPIC_METADATA = "/content/topics/TOPIC_ID/metadata/",
  UPDATE_TOPIC_METADATA = "/content/topics/TOPIC_ID/metadata/METADATA_ID/",
  CREATE_TOPIC_METADATA = "/content/topics/TOPIC_ID/metadata/",
  DELETE_TOPIC_METADATA = "/content/topics/TOPIC_ID/metadata/METADATA_ID/",

  // topics (admin)
  GET_TOPIC_DETAILS_ADMIN = "/content/admin/topics/TOPIC_ID/",
  GET_TOPICS_ADMIN = "/content/admin/topics/",
  GET_TOPIC_BY_ID_ADMIN = "/content/admin/topics/TOPIC_ID/",
  CREATE_TOPIC_ADMIN = "/content/admin/topics/",
  UPDATE_TOPIC_ADMIN = "/content/admin/topics/TOPIC_ID/",
  DELETE_TOPIC_ADMIN = "/content/admin/topics/TOPIC_ID/",

  GET_TOPIC_METADATA_ADMIN = "/content/admin/topics/TOPIC_ID/metadata/",
  UPDATE_TOPIC_METADATA_ADMIN = "/content/admin/topics/TOPIC_ID/metadata/METADATA_ID/",
  CREATE_TOPIC_METADATA_ADMIN = "/content/admin/topics/TOPIC_ID/metadata/",
  DELETE_TOPIC_METADATA_ADMIN = "/content/admin/topics/TOPIC_ID/metadata/METADATA_ID/",

  // sections (public)
  GET_TOPIC_SECTIONS = "/content/sections/",
  GET_SECTIONS_TRENDS = "/superset/dashboards/topic-sections/",
  GET_MINISTRY_PLANNING_INDICATOR_SECTION = "/content/sections/ministry-planning-indicators/",

  // sections
  GET_SECTION_DASHBOARDS = "/superset/dashboards/",
  GET_SECTION_DETAILS = "/content/sections/SECTION_ID/",
  UPDATE_SECTION = "/content/sections/SECTION_ID/",
  CREATE_SECTION = "/content/sections/",
  DELETE_SECTION = "/content/sections/SECTION_ID/",

  GET_SECTION_METADATA = "/content/sections/SECTION_ID/metadata/",
  UPDATE_SECTION_METADATA = "/content/sections/SECTION_ID/metadata/METADATA_ID/",
  CREATE_SECTION_METADATA = "/content/sections/SECTION_ID/metadata/",
  DELETE_SECTION_METADATA = "/content/sections/SECTION_ID/metadata/METADATA_ID/",

  // sections (admin)
  GET_TOPIC_SECTIONS_ADMIN = "/content/admin/sections/",
  GET_SECTION_DETAILS_ADMIN = "/content/admin/sections/SECTION_ID/",
  GET_SECTION_BY_ID_ADMIN = "/content/admin/sections/SECTION_ID/",
  UPDATE_SECTION_ADMIN = "/content/admin/sections/SECTION_ID/",
  CREATE_SECTION_ADMIN = "/content/admin/sections/",
  DELETE_SECTION_ADMIN = "/content/admin/sections/SECTION_ID/",

  GET_SECTION_METADATA_ADMIN = "/content/admin/sections/SECTION_ID/metadata/",
  UPDATE_SECTION_METADATA_ADMIN = "/content/admin/sections/SECTION_ID/metadata/METADATA_ID/",
  CREATE_SECTION_METADATA_ADMIN = "/content/admin/sections/SECTION_ID/metadata/",
  DELETE_SECTION_METADATA_ADMIN = "/content/admin/sections/SECTION_ID/metadata/METADATA_ID/",

  // folders (public)
  GET_SECTION_FOLDERS = "/content/folders/",
  UPDATE_FOLDER = "/content/folders/FOLDER_ID/",
  CREATE_FOLDER = "/content/folders/",
  DELETE_FOLDER = "/content/folders/FOLDER_ID/",

  GET_FOLDER_DETAILS = "/content/folders/FOLDER_ID/",
  GET_FOLDER_METADATA = "/content/folders/FOLDER_ID/metadata/",
  UPDATE_FOLDER_METADATA = "/content/folders/FOLDER_ID/metadata/METADATA_ID/",
  CREATE_FOLDER_METADATA = "/content/folders/FOLDER_ID/metadata/",
  DELETE_FOLDER_METADATA = "/content/folders/FOLDER_ID/metadata/METADATA_ID/",
  CREATE_FOLDER_API = "/superset/dataset-configurations/",

  // folders (admin)
  GET_SECTION_FOLDERS_ADMIN = "/content/admin/folders/",
  UPDATE_FOLDER_ADMIN = "/content/admin/folders/FOLDER_ID/",
  CREATE_FOLDER_ADMIN = "/content/admin/folders/",
  DELETE_FOLDER_ADMIN = "/content/admin/folders/FOLDER_ID/",

  GET_FOLDER_DETAILS_ADMIN = "/content/admin/folders/FOLDER_ID/",
  GET_FOLDER_METADATA_ADMIN = "/content/admin/folders/FOLDER_ID/metadata/",
  UPDATE_FOLDER_METADATA_ADMIN = "/content/admin/folders/FOLDER_ID/metadata/METADATA_ID/",
  CREATE_FOLDER_METADATA_ADMIN = "/content/admin/folders/FOLDER_ID/metadata/",
  DELETE_FOLDER_METADATA_ADMIN = "/content/admin/folders/FOLDER_ID/metadata/METADATA_ID/",
  GET_TABLE_METADATA = "/content/table-metadata/",
  GET_TABLE_METADATA_ADMIN = "/content/admin/table-metadata/",
  CREATE_TABLE_METADATA_ADMIN = "/content/admin/table-metadata/",
  UPDATE_TABLE_METADATA_ADMIN = "/content/admin/table-metadata/TABLE_METADATA_ID/",

  // others
  GET_SEARCH = "/search/",
  GET_SEARCH_SUGGESTIONS = "/search/autocomplete/",
  GET_MAIN_INDICATORS = "/indicators/main/",
  GET_MY_FOLLOWS = "/content/my-follows/",
  GET_TOPIC_BY_ID = "/content/topics/TOPIC_ID/",
  GET_SECTIONS = "/content/topics/TOPIC_ID/sections/",
  GET_SECTIONS_BY_ID = "/content/topics/TOPIC_ID/sections/SECTION_ID/",

  // kpis
  GET_KPIS = "/kpis/admin/",
  GET_KPIS_PUBLIC = "/kpis/",
  CREATE_KPI = "/kpis/admin/",
  GET_AVAILABLE_CHARTS = "/superset/chart/",
  GET_AVAILABLE_PLACEMENTS = "/kpis/admin/available-placements/",
  GET_AVAILABLE_PLACEMENTS_TRENDING_KPIS = "/kpis/with-trends/admin/available-placements/",
  REFRESH_KPI_VALUE = "/kpis/admin/KPI_ID/refresh/",
  DELETE_KPI = "/kpis/admin/KPI_ID/",
  UPDATE_KPI = "/kpis/admin/KPI_ID/",

  // governorate kpis
  GET_KPIS_GOVERNORATE_DETAILED_ADMIN = "/kpis/governorate/admin/",
  GET_KPIS_GOVERNORATE_DETAILED = "/kpis/governorate/",
  CREATE_GOVERNORATE_KPI = "/kpis/governorate/admin/",
  DELETE_GOVERNORATE_KPI = "/kpis/governorate/admin/KPI_ID/",
  UPDATE_GOVERNORATE_KPI = "/kpis/governorate/admin/KPI_ID/",

  // trending kpis
  GET_TRENDING_KPIS = "/kpis/with-trends/admin/",
  CREATE_TRENDING_KPI = "/kpis/with-trends/admin/",
  DELETE_TRENDING_KPI = "/kpis/with-trends/admin/TRENDING_KPI_ID/",
  UPDATE_TRENDING_KPI = "/kpis/with-trends/admin/TRENDING_KPI_ID/",

  // dashboards
  GET_DASHBOARDS = "/superset/dashboards/",
  GET_AVAILABLE_DASHBOARDS = "/superset/dashboards/available/",
  GET_AVAILABLE_SECTIONS = "/superset/dashboards/available-sections/",
  DELETE_DASHBOARD = "/superset/admin/dashboards/DASHBOARD_ID/",
  UPDATE_DASHBOARD = "/superset/admin/dashboards/DASHBOARD_ID/",
  CREATE_DASHBOARD = "/superset/admin/dashboards/",

  // dashboards (admin)
  GET_DASHBOARDS_ADMIN = "/superset/admin/dashboards/",
  GET_AVAILABLE_DASHBOARDS_ADMIN = "/superset/admin/dashboards/available/",

  // config
  GET_POPULATION_GLOBAL_VARIABLES = "/config/population-global-variables/",

  // superset
  GENERATE_SUPERSET_EMBED_TOKEN = "/superset/dashboards/DASHBOARD_ID/embed-token/",

  // feedback
  CREATE_REPLY_FEEDBACK = "/cms/feedback/admin/FEEDBACK_ID/reply/",
  CREATE_FEEDBACK = "/cms/feedback/",
  GET_CATEGORIES = "/cms/feedback/categories/",
  EXPORT_FEEDBACK_CSV = "/cms/feedback/admin/export/csv/",

  // governorate indicators
  GET_GOV_INDICATORS = "",
  GET_AVAILABLE_INDICATORS = "",
  CREATE_GOV_INDICATOR = "",
  DELETE_GOV_INDICATOR = "",

  // citizen applications
  CREATE_NEW_APPLICATION = "/applications/",
  GET_MY_APPLICATIONS = "/applications/",
  GET_APPLICATION_DETAILS = "/applications/APPLICATION_ID/",
  GET_PUBLIC_DIRECTORATES = "/applications/directorates/",

  // services instructions
  GET_PUBLIC_SERVICES_INSTRUCTIONS = "/cms/service-instructions/",
  GET_ADMIN_SERVICES_INSTRUCTIONS = "/cms/service-instructions/admin/",
  GET_SERVICE_INSTRUCTION_DETAILS = "/cms/service-instructions/admin/SERVICE_INSTRUCTION_ID/",
  CREATE_SERVICE_INSTRUCTION = "/cms/service-instructions/admin/",
  UPDATE_SERVICE_INSTRUCTION = "/cms/service-instructions/admin/SERVICE_INSTRUCTION_ID/",
  DELETE_SERVICE_INSTRUCTION = "/cms/service-instructions/admin/SERVICE_INSTRUCTION_ID/",

  // contact us
  GET_CONTACT_US = "/cms/contact-us/",
  GET_PUBLIC_CONTACT_US = "/cms/contact-us/",
  UPDATE_CONTACT_US = "/cms/contact-us/admin/",

  // policies
  GET_PUBLIC_FAQS = "/cms/faq/",
  GET_ADMIN_FAQS = "/cms/faq/admin/",
  CREATE_FAQ = "/cms/faq/admin/",
  UPDATE_FAQ = "/cms/faq/admin/FAQ_ID/",
  DELETE_FAQ = "/cms/faq/admin/FAQ_ID/",

  GET_PUBLIC_POLICIES = "/cms/policies/",
  GET_ADMIN_POLICIES = "/cms/policies/admin/",
  GET_PUBLIC_POLICY = "/cms/policies/POLICY_SLUG/",
  GET_ADMIN_POLICY = "/cms/policies/admin/POLICY_ID/",
  CREATE_POLICY = "/cms/policies/admin/",
  UPDATE_POLICY = "/cms/policies/admin/POLICY_ID/",
  DELETE_POLICY = "/cms/policies/admin/POLICY_ID/",

  GET_PUBLIC_HELP_CENTER = "/cms/help-center/",
  GET_HELP_CENTER = "/cms/help-center/admin/",
  CREATE_HELP_CENTER = "/cms/help-center/admin/",
  UPDATE_HELP_CENTER = "/cms/help-center/admin/CARD_ID/",
  DELETE_HELP_CENTER = "/cms/help-center/admin/CARD_ID/",

  GET_PUBLIC_SOCIAL_MEDIA_LINKS = "/cms/social-media/",
  GET_SOCIAL_MEDIA_LINKS = "/cms/social-media/admin/",
  CREATE_SOCIAL_MEDIA_LINK = "/cms/social-media/admin/",
  UPDATE_SOCIAL_MEDIA_LINK = "/cms/social-media/admin/LINK_ID/",
  DELETE_SOCIAL_MEDIA_LINK = "/cms/social-media/admin/LINK_ID/",

  GET_FEEDBACK_ADMIN = "/cms/feedback/admin/",

  // right to access information
  GET_PUBLIC_RIGHT_TO_ACCESS_INFORMATION = "/cms/right-to-access-information/",
  GET_RIGHT_TO_ACCESS_INFORMATION = "/cms/right-to-access-information/",
  UPDATE_RIGHT_TO_ACCESS_INFORMATION = "/cms/right-to-access-information/admin/",

  //population clock
  GET_POPULATION_CLOCK_KINGDOM = "/config/population-global-variables/",
  CREATE_POPULATION_CLOCK_KINGDOM = "/config/population-global-variables/admin/",

  // platforms
  GET_PUBLIC_PLATFORMS = "/cms/platforms/",
  GET_PLATFORMS = "/cms/platforms/admin/",
  GET_PUBLIC_PLATFORM = "/cms/platforms/PLATFORM_ID/",
  GET_PLATFORM = "/cms/platforms/admin/PLATFORM_ID/",
  DELETE_PLATFORM = "/cms/platforms/admin/PLATFORM_ID/",
  CREATE_PLATFORM = "/cms/platforms/admin/",
  UPDATE_PLATFORM = "/cms/platforms/admin/PLATFORM_ID/",
  // events
  GET_EVENTS = "/calendar/events/",
  GET_EVENTS_ADMIN = "/calendar/events/admin/",
  CREATE_EVENT = "/calendar/events/admin/",
  UPDATE_EVENT = "/calendar/events/admin/EVENT_ID/",
  DELETE_EVENT = "/calendar/events/admin/EVENT_ID/",

  // reminders
  CREATE_REMINDER = "/calendar/reminders/",
  GET_MY_REMINDERS = "/calendar/reminders/",
  GET_REMINDER = "/calendar/reminders/REMINDER_ID/",
  DELETE_REMINDER = "/calendar/reminders/REMINDER_ID/",

  // workflow
  SUBMIT_TOPIC_TO_WORKFLOW = "/content/admin/topics/TOPIC_ID/submit-to-workflow/",
  SUBMIT_SECTION_TO_WORKFLOW = "/content/admin/sections/SECTION_ID/submit-to-workflow/",
  SUBMIT_FOLDER_TO_WORKFLOW = "/content/admin/folders/FOLDER_ID/submit-to-workflow/",
  SUBMIT_KPI_TO_WORKFLOW = "/kpis/admin/KPI_ID/submit-to-workflow/",
  SUBMIT_TRENDING_KPI_TO_WORKFLOW = "/kpis/with-trends/admin/TRENDING_KPI_ID/submit-to-workflow/",
  SUBMIT_DASHBOARD_TO_WORKFLOW = "/superset/admin/dashboards/DASHBOARD_ID/submit-to-workflow/",
  SUBMIT_DATASET_TO_WORKFLOW = "/superset/admin/datasets/DATASET_ID/submit-to-workflow/",
  GET_REVIEW_POOL = "/workflow/review-pool/",
  GET_REVIEW_POOL_DETAILS = "/workflow/review-pool/INSTANCE_ID/",
  CLAIM_APPLICATIONS = "/workflow/review-pool/INSTANCE_ID/claim/",
  GET_ASSIGNED = "/workflow/assigned/",
  GET_ASSIGNED_DETAILS = "/workflow/assigned/INSTANCE_ID/",
  GET_WORKFLOW_INSTANCES = "/workflow/instances/",
  GET_WORKFLOW_INSTANCE_DETAILS = "/workflow/instances/INSTANCE_ID/",
  GET_WORKFLOW_REOPEN_TARGETS = "/workflow/instances/INSTANCE_ID/reopen-targets/",
  POST_WORKFLOW_INSTANCE_REOPEN = "/workflow/instances/INSTANCE_ID/reopen/",
  UNCLAIM_APPLICATIONS = "/workflow/assigned/INSTANCE_ID/unclaim/",
  POST_APPLICATIONS_ACTION = "/workflow/assigned/INSTANCE_ID/action/",
  GET_AUDIT_LOG = "/workflow/audit-log/CONTENT_TYPE/OBJECT_ID/",

  /** Paginated system audit log list */
  GET_SYSTEM_AUDIT_LOGS = "/audit/logs/",
  /** Single system audit log entry */
  GET_SYSTEM_AUDIT_LOG_DETAIL = "/audit/logs/LOG_ID/",
  GET_WORKFLOWS = "/workflow/workflows/",
  GET_WORKFLOW_DETAILS = "/workflow/workflows/WORKFLOW_ID/",
  GET_WORKFLOW_STEPS = "/workflow/steps/",
  GET_WORKFLOW_STEP_DETAILS = "/workflow/steps/STEP_ID/",
  UPDATE_WORKFLOW_STEP = "/workflow/steps/STEP_ID/",
  GET_WORKFLOW_STEP_DEADLINE_CONFIGS = "/workflow/step-deadline-config/",
  CREATE_WORKFLOW_STEP_DEADLINE_CONFIG = "/workflow/step-deadline-config/",
  UPDATE_WORKFLOW_STEP_DEADLINE_CONFIG = "/workflow/step-deadline-config/STEP_DEADLINE_CONFIG_ID/",
  EXPORT_WORKFLOW_STEP_DEADLINE_CONFIG_CSV = "/workflow/step-deadline-config/export/csv/",

  // notifications
  GET_NOTIFICATIONS = "/notifications/",
  MARK_NOTIFICATIONS_READ = "/notifications/mark-read/",
  GET_UNREAD_NOTIFICATIONS_COUNT = "/notifications/unread-count/",

  // organization (applications admin)
  GET_DIRECTORATES = "/applications/admin/directorates/",
  GET_PUBLIC_APPLICATION_DIRECTORATES = "/applications/directorates/",
  GET_DIRECTORATE_DETAILS = "/applications/admin/directorates/DIRECTORATE_ID/",
  CREATE_DIRECTORATE = "/applications/admin/directorates/",
  UPDATE_DIRECTORATE = "/applications/admin/directorates/DIRECTORATE_ID/",

  // external entity excel application
  CREATE_EXTERNAL_ENTITY = "/applications/employee/external-entity-excel/",
  GET_LIAISON_OFFICER_ROLES = "/applications/employee/liaison-officer-roles/",

  GET_DEPARTMENTS = "/applications/admin/departments/",
  GET_PUBLIC_APPLICATION_DEPARTMENTS = "/applications/departments/",
  GET_DEPARTMENT_DETAILS = "/applications/admin/departments/DEPARTMENT_ID/",
  CREATE_DEPARTMENT = "/applications/admin/departments/",
  UPDATE_DEPARTMENT = "/applications/admin/departments/DEPARTMENT_ID/",
}
