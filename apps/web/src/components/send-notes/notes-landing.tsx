"use client";

import { LandingHero, NoteForm } from "@/components";
import { WebRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent } from "@workspace/ui";

export function NotesLanding() {
  const { locale } = useI18n();
  const { breadcrumbs } = locale.web.sendNotes;

  const crumbs = [
    {
      title: breadcrumbs.home, 
      route: WebRoutes.HOME_PAGE,
    },
    {
      title: breadcrumbs.sendNotes,
      route: WebRoutes.SEND_NOTES_PAGE,
    },
  ];

  return (
    <section className="w-full flex flex-col gap-4 items-center">
      <LandingHero />

      <section className=" flex flex-col gap-4 items-center lg:w-[83vw] pb-10  px-13 lg:px-0 mx-auto  rounded-lg w-full max-w-7xl">
        <BreadcrumbsComponent crumbs={crumbs} className="my-6" />
        <NoteForm />
      </section>
    </section>
  );
}
