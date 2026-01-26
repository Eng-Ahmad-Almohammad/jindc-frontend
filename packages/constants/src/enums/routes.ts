export enum WebRoutes {
  HOME_PAGE = "/",
  GOV_PAGE = "/gov/GOV_ID",
  TOPIC_PAGE = "/topic/TOPIC_ID",
  SECTION_PAGE = "/topic/TOPIC_ID/SECTION_ID",
  SEARCH_PAGE = "/search",
  FLEXMONSTER_PAGE = "/flexmonster/DASHBOARD_ID",
  UNDER_PROCESS_PAGE = "/under-process",
  KPIS_PAGE = "/kpis",
  SEND_NOTES_PAGE = "/send-notes",
}

export enum UserRoutes {
  // home page
  HOME_PAGE = "/",
  FOOTER_CONFIG_PAGE = "/footer",
  CALENDAR_CONFIG_PAGE = "/calendar",
  KINGDOM_KPIS_PAGE = "/kingdom",
  KINGDOM_POPULATION_CLOCK_PAGE = "/kingdom/clock",
  GOVERNORATES_PAGE = "/govs",
  GOVERNORATE_DETAILS_PAGE = "/govs/GOV_ID",
  GOVERNORATE_KPIS_PAGE = "/govs/GOV_ID/kpis",
  GOVERNORATE_TREND_CHARTS_PAGE = "/govs/GOV_ID/trends",
  GOVERNORATE_POPULATION_CLOCK_PAGE = "/govs/GOV_ID/clock",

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

  // clock
  CLOCK_PAGE = "/clock",
  CLOCK_GOV_PAGE = "/clock/gov",

  // contents
  TOPICS_PAGE = "/topics",
  TOPIC_DETAILS_PAGE = "/topics/TOPIC_ID",
  SECTION_DETAILS_PAGE = "/topics/TOPIC_ID/SECTION_ID",

  // charts
  LINEAR_DASHBOARDS_PAGE = "/linear",

  // datasets
  DATASETS_UNPUBLISHED_PAGE = "/datasets",
  DATASETS_PUBLISHED_PAGE = "/datasets/published",
  DATASETS_CREATE_PAGE_STEP_1 = "/datasets/create",
  DATASETS_CREATE_PAGE_STEP_2 = "/datasets/create/columns",
  DATASETS_CREATE_PAGE_STEP_3 = "/datasets/create/folder",
  DATASETS_CREATE_PAGE_STEP_4 = "/datasets/create/name",

  // auth
  LOGIN_PAGE = "/auth/login",
  LOCAL_SPLASH_PAGE = "/auth/splash",
  // note management
  NOTE_MANAGEMENT_PAGE = "/note-management",
}
