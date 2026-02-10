"use client";
import { WebRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { MultilingualLink } from "@workspace/ui";

export function SelectiveIndicatorsContent() {
  const { locale, lang } = useI18n();
  const { maps } = locale.web.landingPage;

  const mapContent = [
    {
      name: maps.racingIndicators,
      link: WebRoutes.KPIS_PAGE,
    },
    // {
    //   name: maps.inistryPlanningIndicators,
    //   link: "https://fsmis.dos.gov.jo/superset/dashboard/f6939a35-1620-4538-81e4-703199797a69/?standalone=1&native_filters_key=OGJ53trHxrtp7nf0DQSI17RQOiJgMMtcL_r9XQ5VQ6mhg2RJa7x8zR4oJjDkkT1G",
    //   isExternal: true,
    // },
    {
      name: maps.statisticalBook,
      link: "https://dos-yearbook.netlify.app/",
      isExternal: true,
    },
    {
      name: maps.calendar,
      link: WebRoutes.STATISTICAL_CALENDAR_PAGE,
    },
  ];

  return (
    <div className="flex gap-3 justify-between text-lg">
      {mapContent?.map(({ isExternal, link, name }) => (
        <div key={name} className="w-full">
          <MultilingualLink
            lang={lang}
            href={link}
            isExternal={isExternal}
            className="hover:underline transition-colors text-white rounded px-2 py-1 -mx-2 -my-1 text-lg"
            preserveParams={false}
          >
            {name}
          </MultilingualLink>
        </div>
      ))}
    </div>
  );
}
