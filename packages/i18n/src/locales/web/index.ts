import { applicationsAr, applicationsEn } from "./applications";
import { authAr, authEn } from "./auth";
import { footerAr, footerEn } from "./footer";
import { govAr, govEn } from "./gov";
import { headerAr ,headerEn  } from "./header";
import { landingPageAr, landingPageEn } from "./landing-page";
import { mainTopicsAr, mainTopicsEn } from "./main-topic";
import { profileAr, profileEn } from "./profile";
import { sectionAr, sectionEn } from "./section";
import { sendNotesAr, sendNotesEn } from "./send-notes";

export const webAr = {
  auth: authAr,
  header: headerAr,
  landingPage: landingPageAr,
  footer: footerAr,
  mainTopics: mainTopicsAr,
  section: sectionAr,
  gov: govAr,
  sendNotes: sendNotesAr,
  profile: profileAr,
  applications: applicationsAr,
};

export const webEn = {
  auth: authEn,
  header: headerEn,
  landingPage: landingPageEn,
  footer: footerEn,
  mainTopics: mainTopicsEn,
  section: sectionEn,
  gov: govEn,
  sendNotes: sendNotesEn,
  profile: profileEn,
  applications: applicationsEn,
};
