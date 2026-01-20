"use client";

import { useI18n } from "@workspace/i18n";
import { MultilingualLink } from "@workspace/ui";

export function PlatformContent() {
  const { locale, lang } = useI18n();

  const { platform } = locale.web.landingPage;

  const platforms = [
    {
      name: platform.DOS,
      link: "https://dosweb.dos.gov.jo/ar/",
      isExternal: true,
    },
    {
      name: platform.jordanianDevelopmentPortal,
      link: "http://jdp.dos.gov.jo/Quantitative-Analysis/National/Annual/",
      isExternal: true,
    },
    {
      name: platform.foodSecurity,
      link: "https://enhancedietsanalytics.wfp.org/",
      isExternal: true,
    },
    {
      name: platform.womenStatistics,
      link: "https://women.jo/ar",
      isExternal: true,
    },
  ];

  return (
    <div className="grid grid-cols-3 lg:grid-cols-4 gap-3 justify-between text-lg">
      {platforms?.map(({ name, link, isExternal }) => (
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
