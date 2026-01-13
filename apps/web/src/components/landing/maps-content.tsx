"use client";
import { Button } from "@heroui/react";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";

export function MapsContent() {
  const { locale, lang } = useI18n();
  const { push } = useCustomRouter();
  const { maps } = locale.web.landingPage;
  const mapContent = [
    {
      name: maps.racingIndicators,
      link: `${lang}/race1`,
      isExternal: true,
    },
    {
      name: maps.inistryPlanningIndicators,
      link: "https://fsmis.dos.gov.jo/superset/dashboard/f6939a35-1620-4538-81e4-703199797a69/?native_filters_key=OGJ53trHxrtp7nf0DQSI17RQOiJgMMtcL_r9XQ5VQ6mhg2RJa7x8zR4oJjDkkT1G",
      isExternal: true,
    },
  ];
  return (
    <div className="flex gap-3 justify-between text-lg">
      {mapContent.map((map) => (
        <div key={map.name} className="w-full">
          {map.isExternal ? (
            <Button
              variant="light"
              onPress={() =>
                push({ href: map.link, options: { isExternal: true } })
              }
              className="hover:bg-white/80 transition-colors text-white rounded px-2 py-1 -mx-2 -my-1 text-lg"
            >
              {map.name}
            </Button>
          ) : (
            <Button
              variant="light"
              onPress={() => push({ href: map.link })}
              className="hover:bg-white/80 transition-colors text-white rounded px-2 py-1 -mx-2 -my-1 text-lg"
            >
              {map.name}
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}
