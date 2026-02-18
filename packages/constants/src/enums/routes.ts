export enum WebRoutes {
  HOME_PAGE = "/",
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
}

export enum UserRoutes {
  // home page
  HOME_PAGE = "/",
  CALENDAR_CONFIG_PAGE = "/calendar",
  KINGDOM_KPIS_PAGE = "/kingdom",
  KINGDOM_POPULATION_CLOCK_PAGE = "/kingdom/clock",
  GOVERNORATES_PAGE = "/govs",
  GOVERNORATE_DETAILS_PAGE = "/govs/GOV_ID",
  GOVERNORATE_KPIS_PAGE = "/govs/GOV_ID/kpis",
  GOVERNORATE_TREND_CHARTS_PAGE = "/govs/GOV_ID/trends",
  GOVERNORATE_POPULATION_CLOCK_PAGE = "/govs/GOV_ID/clock",
  PLATFORMS_PAGE = "/platforms",

  // dashboards
  DASHBOARDS_UNPUBLISHED_PAGE = "/dashboards",
  DASHBOARDS_PUBLISHED_PAGE = "/dashboards/published",
  DASHBOARDS_CREATE_PAGE_STEP_1 = "/dashboards/create",
  DASHBOARDS_CREATE_PAGE_STEP_2 = "/dashboards/create/place",
  DASHBOARDS_CREATE_PAGE_STEP_3 = "/dashboards/create/info",

  // kpis
  KPIS_PAGE = "/kpis",
  KPI_CREATE_PAGE_STEP_1 = "/kpis/create",
  KPI_CREATE_PAGE_STEP_2 = "/kpis/create/info",
  KPI_CREATE_PAGE_STEP_3 = "/kpis/create/placement",
  TRENDING_KPI_CREATE_PAGE_STEP_1 = "/kpis-with-trends/create",
  TRENDING_KPI_CREATE_PAGE_STEP_2 = "/kpis-with-trends/create/placement",
  TRENDING_KPI_CREATE_PAGE_STEP_3 = "/kpis-with-trends/create/info",
  TRENDING_KPI_CREATE_PAGE_STEP_4 = "/kpis-with-trends/create/name",

  // clock
  CLOCK_PAGE = "/clock",
  CLOCK_GOV_PAGE = "/clock/gov",

  // contents
  TOPICS_PAGE = "/topics",
  TOPIC_KPIS_PAGE = "/topics/TOPIC_ID",
  TOPIC_TRENDING_KPIS_PAGE = "/topics/TOPIC_ID/trending",
  TOPIC_SECTIONS_PAGE = "/topics/TOPIC_ID/sections",
  SECTION_DETAILS_PAGE = "/topics/TOPIC_ID/sections/SECTION_ID",
  SECTION_TRENDING_KPIS_PAGE = "/topics/TOPIC_ID/sections/SECTION_ID/trending",
  SECTION_DASHBOARDS_PAGE = "/topics/TOPIC_ID/sections/SECTION_ID/dashboards",
  SECTION_FOLDERS_PAGE = "/topics/TOPIC_ID/sections/SECTION_ID/folders",
  FOLDER_DETAILS_PAGE = "/topics/TOPIC_ID/sections/SECTION_ID/folders/FOLDER_ID",

  // charts
  LINEAR_DASHBOARDS_PAGE = "/linear",

  // datasets
  DATASETS_UNPUBLISHED_PAGE = "/datasets",
  DATASETS_PUBLISHED_PAGE = "/datasets/published",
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

  // users settings
  USERS_SETTINGS_PAGE = "/users",
  USER_DETAILS_PAGE = "/users/USER_ID",
  ROLES_SETTINGS_PAGE = "/roles",
  ROLE_DETAILS_PAGE = "/roles/ROLE_ID",
}
