"use client";
import { Button } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";

export function ModalingContent() {
  const { locale } = useI18n();
  const { modalingContent } = locale.web.landingPage;
  const { push } = useCustomRouter();
  const modalContent = [
    {
      name: modalingContent.foodChain,
      link: "https://enhancedietsanalytics.wfp.org/",
      isExternal: true,
    },
    {
      name: modalingContent.populationCensus,
      link: WebRoutes.UNDER_PROCESS_PAGE,
    },
    {
      name: modalingContent.nationalAccounts,
      link: WebRoutes.UNDER_PROCESS_PAGE,
    },
    {
      name: modalingContent.timeSeries,
      link: WebRoutes.UNDER_PROCESS_PAGE,
    },
  ];
  return (
    <div className="flex gap-3 justify-between text-lg">
      {modalContent.map((modal) => (
        <div key={modal.name} className="w-full">
          {modal.isExternal ? (
            <Button
              variant="light"
              onPress={() =>
                push({ href: modal.link, options: { isExternal: true } })
              }
              className="hover:bg-white/80 transition-colors text-white rounded px-2 py-1 -mx-2 -my-1 text-lg"
            >
              {modal.name}
            </Button>
          ) : (
            <Button
              variant="light"
              onPress={() => push({ href: modal.link })}
              className="hover:bg-white/80 transition-colors text-white rounded px-2 py-1 -mx-2 -my-1 text-lg"
            >
              {modal.name}
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}
