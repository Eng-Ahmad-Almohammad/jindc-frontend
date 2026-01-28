import { authAr, authEn } from "./auth";
import { dashboardsAr, dashboardsEn } from "./dashboards";
import { datasetsAr, datasetsEn } from "./datasets";
import { footerAr, footerEn } from "./footer";
import { govsAr, govsEn } from "./govs";
import { headerAr, headerEn } from "./header";
import { homeAr, homeEn } from "./home";
import { kingdomAr, kingdomEn } from "./kingdom";
import { kpisAr, kpisEn } from "./kpis";
import { noteManagementAr, noteManagementEn } from "./note-management";
import { topicsAr, topicsEn } from "./topics";
import { clockManagementAr, clockManagementEn } from "./clock-management";

export const userAr = {
  auth: authAr,
  header: headerAr,
  home: homeAr,
  govs: govsAr,
  kingdom: kingdomAr,
  topics: topicsAr,
  datasets: datasetsAr,
  kpis: kpisAr,
  dashboards: dashboardsAr,
  footer: footerAr,
  noteManagement: noteManagementAr,
  clockManagement: clockManagementAr,
};

export const userEn = {
  auth: authEn,
  header: headerEn,
  home: homeEn,
  govs: govsEn,
  kingdom: kingdomEn,
  topics: topicsEn,
  datasets: datasetsEn,
  kpis: kpisEn,
  dashboards: dashboardsEn,
  footer: footerEn,
  noteManagement: noteManagementEn,
  clockManagement: clockManagementEn,
};
