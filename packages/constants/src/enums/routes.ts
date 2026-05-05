export enum WebRoutes {
  HOME_PAGE = "/",
  LOGIN_PAGE = "/auth/login",
  REGISTER_PAGE = "/auth/register",
  OTP_PAGE = "/auth/otp",
  FORGOT_PASS_PAGE = "/auth/forgot-pass",
  RESET_PASS_PAGE = "/auth/reset-pass",
  AUTH_SPLASH_PAGE = "/auth/splash",
  GOV_PAGE = "/gov/GOV_ID",
  TOPIC_PAGE = "/topic/TOPIC_ID",
  SECTION_PAGE = "/topic/TOPIC_ID/SECTION_ID",
  SEARCH_PAGE = "/search",
  FLEXMONSTER_PAGE = "/flexmonster/DASHBOARD_ID",
  UNDER_PROCESS_PAGE = "/under-process",
  ASSISTANCE_PAGE = "/help-center",
  KPIS_PAGE = "/kpis",
  SEND_NOTES_PAGE = "/send-notes",

  TRANSFER_TO_SEARCH_PAGE = "/transfer-to-search",
  SERVICE_DATA_REQUEST_PAGE = "/service-data-request",
  FAQ_PAGE = "/faq",
  POLICIES_PAGE = "/policies/POLICY_SLUG",
  PLATFORMS_PAGE = "/platforms/PLATFORM_ID",
  STATISTICAL_CALENDAR_PAGE = "/calendar",

  // applications (under profile)
  TRANSFER_TO_RESEARCHER_PAGE = "/transfer-to-researcher",
  STATISTICAL_DATA_REQUEST_PAGE = "/statistical-data-request",

  // profile
  PROFILE_DETAILS_PAGE = "/profile",
  PROFILE_RESET_PASSWORD_PAGE = "/profile/reset-password",
  PROFILE_FOLLOWINGS_PAGE = "/profile/followings",
  PROFILE_MY_APPLICATIONS_PAGE = "/profile/applications",
  PROFILE_APPLICATION_DETAILS_PAGE = "/profile/applications/APPLICATION_ID",
  PROFILE_DELETE_ACCOUNT_PAGE = "/profile/delete-account",
  PROFILE_REMINDERS_PAGE = "/profile/reminders",
}

export enum UserRoutes {
  // home page
  HOME_PAGE = "/",
  CALENDAR_CONFIG_PAGE = "/calendar",
  KINGDOM_KPIS_PAGE = "/kingdom",
  KINGDOM_POPULATION_CLOCK_PAGE = "/kingdom/clock",

  // govs
  GOVERNORATES_PAGE = "/govs",
  GOVERNORATE_DETAILED_KPIS_PAGE = "/govs/GOV_ID",
  GOVERNORATE_KPIS_PAGE = "/govs/GOV_ID/kpis",
  GOVERNORATE_TREND_CHARTS_PAGE = "/govs/GOV_ID/trends",
  GOVERNORATE_POPULATION_CLOCK_PAGE = "/govs/GOV_ID/clock",

  // platforms
  PLATFORMS_PAGE = "/platforms",

  // dashboards
  DASHBOARDS_CREATE_PAGE_STEP_1 = "/dashboards/create",
  DASHBOARDS_CREATE_PAGE_STEP_2 = "/dashboards/create/select-dashboard",
  DASHBOARDS_CREATE_PAGE_STEP_3 = "/dashboards/create/floresh-empeded-url",
  DASHBOARDS_CREATE_PAGE_STEP_4 = "/dashboards/create/info",

  // kpis
  KPI_CREATE_PAGE_STEP_1 = "/kpis/create",
  KPI_CREATE_PAGE_STEP_2 = "/kpis/create/info",

  // trending kpis
  TRENDING_KPI_CREATE_PAGE_STEP_1 = "/kpis-with-trends/create",
  TRENDING_KPI_CREATE_PAGE_STEP_2 = "/kpis-with-trends/create/info",

  // clock
  CLOCK_PAGE = "/clock",
  CLOCK_GOV_PAGE = "/clock/gov",

  // contents
  TOPICS_PAGE = "/topics",
  TOPIC_SECTIONS_PAGE = "/topics/TOPIC_ID/",
  TOPIC_KPIS_PAGE = "/topics/TOPIC_ID/kpis",
  TOPIC_TRENDING_KPIS_PAGE = "/topics/TOPIC_ID/trending",

  SECTION_FOLDERS_PAGE = "/topics/TOPIC_ID/SECTION_ID/",
  SECTION_KPIS_PAGE = "/topics/TOPIC_ID/SECTION_ID/kpis",
  SECTION_TRENDING_KPIS_PAGE = "/topics/TOPIC_ID/SECTION_ID/trending",
  SECTION_DASHBOARDS_PAGE = "/topics/TOPIC_ID/SECTION_ID/dashboards",

  FOLDER_DETAILS_PAGE = "/topics/TOPIC_ID/SECTION_ID/FOLDER_ID",
  FOLDER_METADATA_PAGE = "/topics/TOPIC_ID/SECTION_ID/FOLDER_ID/metadata",

  // charts
  LINEAR_DASHBOARDS_PAGE = "/linear",

  // datasets
  DATASETS_CREATE_PAGE_STEP_1 = "/datasets/create",
  DATASETS_CREATE_PAGE_STEP_2 = "/datasets/create/columns",
  DATASETS_CREATE_PAGE_STEP_3 = "/datasets/create/folder",
  DATASETS_CREATE_PAGE_STEP_4 = "/datasets/create/name",

  // footer
  FOOTER_TOOLS_PAGE = "/footer",
  FOOTER_POLICIES_PAGE = "/footer/policies",
  FOOTER_CONTACT_US_PAGE = "/footer/contact-us",
  FOOTER_CONTACTS_PAGE = "/footer/contacts",
  FOOTER_ASSISTANT_PAGE = "/footer/assistant",

  // auth
  LOGIN_PAGE = "/auth/login",
  LOCAL_SPLASH_PAGE = "/auth/splash",

  // note management
  NOTE_MANAGEMENT_PAGE = "/note-management",

  // audit logs
  AUDIT_LOGS_PAGE = "/audit-logs",
  AUDIT_LOG_DETAILS_PAGE = "/audit-logs/LOG_ID",

  // notifications
  NOTIFICATIONS_PAGE = "/notifications",

  // users settings
  USERS_SETTINGS_PAGE = "/users",
  USER_DETAILS_PAGE = "/users/USER_ID",
  ROLES_SETTINGS_PAGE = "/roles",
  ROLE_DETAILS_PAGE = "/roles/ROLE_ID",

  // applications
  APPLICATIONS_PAGE = "/applications",
  EXTERNAL_ENTITIES_FORMS_PAGE = "/external-entities-forms",

  // services settings
  SERVICES_SETTINGS_DEFAULT_TIMES_PAGE = "/services-settings",
  SERVICES_SETTINGS_REOPEN_APPLICATIONS_PAGE = "/services-settings/reopen-applications",
  WORKFLOW_DETAILS_PAGE = "/workflows/WORKFLOW_ID",

  // organization
  ORGANIZATION_PAGE = "/org",
  DIRECTORATE_DETAILS_PAGE = "/org/DIRECTORATE_ID",
  DEPARTMENT_DETAILS_PAGE = "/org/DIRECTORATE_ID/DEPARTMENT_ID",
  // flexmonster
  FLEXMONSTER_PAGE = "/applications/FLEXMONSTER_ID",
}
