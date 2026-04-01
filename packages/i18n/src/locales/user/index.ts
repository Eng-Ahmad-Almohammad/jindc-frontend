"use client";
import { applicationsAr, applicationsEn } from "./applications";
import { auditLogsAr, auditLogsEn } from "./audit-logs";
import { authAr, authEn } from "./auth";
import {
  calendarManagementAr,
  calendarManagementEn,
} from "./calendar-management";
import { clockManagementAr, clockManagementEn } from "./clock-management";
import { dashboardsAr, dashboardsEn } from "./dashboards";
import {
  externalEntitiesFormsAr,
  externalEntitiesFormsEn,
} from "./external-entities-forms";
import { datasetsAr, datasetsEn } from "./datasets";
import { footerAr, footerEn } from "./footer";
import { govsAr, govsEn } from "./govs";
import { headerAr, headerEn } from "./header";
import { homeAr, homeEn } from "./home";
import { kingdomAr, kingdomEn } from "./kingdom";
import { kpisAr, kpisEn } from "./kpis";
import { noteManagementAr, noteManagementEn } from "./note-management";
import {
  platformManagementAr,
  platformManagementEn,
} from "./platform-management";
import { organizationAr, organizationEn } from "./organization";
import {
  servicesSettingsAr,
  servicesSettingsEn,
} from "./services-settings";
import { topicsAr, topicsEn } from "./topics";
import { usersSettingsAr, usersSettingsEn } from "./users-settings";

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
  platformManagement: platformManagementAr,
  organization: organizationAr,
  usersSettings: usersSettingsAr,
  calendarManagement: calendarManagementAr,
  applications: applicationsAr,
  servicesSettings: servicesSettingsAr,
  auditLogs: auditLogsAr,
  externalEntitiesForms: externalEntitiesFormsAr,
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
  platformManagement: platformManagementEn,
  organization: organizationEn,
  usersSettings: usersSettingsEn,
  calendarManagement: calendarManagementEn,
  applications: applicationsEn,
  servicesSettings: servicesSettingsEn,
  auditLogs: auditLogsEn,
  externalEntitiesForms: externalEntitiesFormsEn,
};
