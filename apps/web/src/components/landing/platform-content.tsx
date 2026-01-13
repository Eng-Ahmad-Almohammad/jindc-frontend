"use client";
import { Button } from "@heroui/react";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";

export function PlatformContent() {
  const { locale } = useI18n();
  const { platform } = locale.web.landingPage;
  const { push } = useCustomRouter();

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
  ];

  return (
    <div className="flex gap-3 justify-between text-lg">
      {platforms?.map((platformItem) => (
        <div key={platformItem.name} className="w-full">
          <Button
            variant="light"
            onPress={() =>
              push({ href: platformItem.link, options: { isExternal: true } })
            }
            className="hover:bg-white/80 transition-colors text-white rounded px-2 py-1 -mx-2 -my-1 text-lg"
          >
            {platformItem.name}
          </Button>
        </div>
      ))}
    </div>
  );
}
