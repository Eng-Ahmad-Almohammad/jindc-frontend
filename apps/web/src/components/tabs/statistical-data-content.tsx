"use client";

import { WebRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { MultilingualLink } from "@workspace/ui";

export function StatisticalDataContent() {
  const { locale, lang } = useI18n();
  const { statisticalServices } = locale.web.landingPage;

  const statisticalDataContent = [
    {
      name: statisticalServices.AccountChangeService,
      link: WebRoutes.UNDER_PROCESS_PAGE,
    },
    {
      name: statisticalServices.StatisticalDataRequestServices,
      link: WebRoutes.UNDER_PROCESS_PAGE,
    },
  ];

  return (
    <div className="flex gap-3 justify-between text-lg">
      {statisticalDataContent?.map(({ name, link }) => (
        <div key={name} className="w-full">
          <MultilingualLink
            preserveParams={false}
            lang={lang}
            href={link}
            className="hover:underline transition-colors text-white rounded px-2 py-1 -mx-2 -my-1 text-lg"
          >
            {name}
          </MultilingualLink>
        </div>
      ))}
    </div>
  );
}
