export enum WebRoutes {
  HOME_PAGE = "/",
  GOV_PAGE = "/gov/GOV_ID",
  TOPIC_PAGE = "/topic/TOPIC_ID",
  SECTION_PAGE = "/topic/TOPIC_ID/SECTION_ID",
  SEARCH_PAGE = "/search",
  FLEXMONSTER_PAGE = "/flexmonster/DASHBOARD_ID",
  UNDER_PROCESS_PAGE = "/under-process",
  KPIS_PAGE = "/kpis",
}

export enum UserRoutes {
  // dashboards
  DASHBOARDS_UNPUBLISHED_PAGE = "/",
  DASHBOARDS_PUBLISHED_PAGE = "/published",
  DASHBOARDS_CREATE_PAGE_STEP_1 = "/create",
  DASHBOARDS_CREATE_PAGE_STEP_2 = "/create/place",
  DASHBOARDS_CREATE_PAGE_STEP_3 = "/create/info",

  // kpis
  KPIS_PAGE = "/kpis",
  KPI_CREATE_PAGE_STEP_1 = "/kpis/create",
  KPI_CREATE_PAGE_STEP_2 = "/kpis/create/info",
  KPI_CREATE_PAGE_STEP_3 = "/kpis/create/placement",

  // clock
  CLOCK_PAGE = "/clock",

  // topics & contents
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

  // footer
  FOOTER_TOOLS_PAGE = "/footer",
  FOOTER_POLICIES_PAGE = "/footer/policies",
  FOOTER_CONTACT_US_PAGE = "/footer/contact-us",
  FOOTER_CONTACTS_PAGE = "/footer/contacts",
}
