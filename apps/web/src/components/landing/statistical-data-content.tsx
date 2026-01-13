"use client";
import { Button } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";

export function StatisticalDataContent() {
  const { push } = useCustomRouter();
  const { locale } = useI18n();
  const { statisticalServices } = locale.web.landingPage;
  const statisticalDataContent = [
    {
      name: statisticalServices.AccountRemovalService,
      link: WebRoutes.UNDER_PROCESS_PAGE,
    },
    {
      name: statisticalServices.StatisticalDataRequestServices,
      link: WebRoutes.UNDER_PROCESS_PAGE,
    },
  ];
  return (
    <div className="flex gap-3 justify-between text-lg">
      {statisticalDataContent?.map((statisticalData) => (
        <div key={statisticalData.name} className="w-full">
          <Button
            variant="light"
            onPress={() => push({ href: statisticalData.link })}
            className="hover:bg-white/80 transition-colors text-white rounded px-2 py-1 -mx-2 -my-1 text-lg"
          >
            {statisticalData.name}
          </Button>
        </div>
      ))}
    </div>
  );
}
