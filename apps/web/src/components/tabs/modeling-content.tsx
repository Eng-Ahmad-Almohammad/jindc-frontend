"use client";
import { WebRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { MultilingualLink } from "@workspace/ui";

export function ModelingContent() {
  const { locale, lang } = useI18n();
  const { modelingContent } = locale.web.landingPage;

  const modalContent = [
    {
      name: modelingContent.foodChain,
      link: "https://enhancedietsanalytics.wfp.org/",
      isExternal: true,
    },
    {
      name: modelingContent.populationCensus,
      link: WebRoutes.UNDER_PROCESS_PAGE,
    },
    {
      name: modelingContent.nationalAccounts,
      link: WebRoutes.UNDER_PROCESS_PAGE,
    },
    {
      name: modelingContent.timeSeries,
      link: WebRoutes.UNDER_PROCESS_PAGE,
    },
  ];

  return (
    <div className="flex gap-3 justify-between text-lg">
      {modalContent?.map(({ name, link, isExternal }) => (
        <div key={name} className="w-full">
          <MultilingualLink
            preserveParams={false}
            lang={lang}
            href={link}
            isExternal={isExternal}
            className="hover:underline transition-colors text-white rounded px-2 py-1 -mx-2 -my-1 text-lg"
          >
            {name}
          </MultilingualLink>
        </div>
      ))}
    </div>
  );
}
