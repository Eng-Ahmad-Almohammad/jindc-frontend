"use client";

import { BASE_BACKEND_API } from "@/constants";
import { Skeleton } from "@heroui/react";
import { useGetPlatforms } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { MultilingualLink } from "@workspace/ui";
import React, { useMemo } from "react";

type PlatformItem = {
  key: string;
  value: string | null | undefined;
  href: string;
};

export function PlatformsSection() {
  const { locale, lang } = useI18n();

  const { platforms, emptyPlatforms } = locale.web.footer;

  const { data: platformsData, isPending } = useGetPlatforms({
    BASE_BACKEND_API,
    isPublic: true,
  });

  const platformItems = useMemo(() => {
    return (platformsData?.data || []).map(
      (platform): PlatformItem => ({
        key: platform.id,
        value: localize({ key: "name", lang, object: platform }),
        href: platform?.url || "",
      }),
    );
  }, [platformsData, lang]);

  const isEmpty = !isPending && platformItems.length === 0;

  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
        {platforms}
      </h4>

      <ul className="flex flex-col gap-2">
        {isPending && (
          <>
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton
                key={index}
                className="h-4 w-full bg-white/20 opacity-50 rounded-md"
              />
            ))}
          </>
        )}

        {isEmpty && (
          <li className="text-white/70 font-light text-sm">{emptyPlatforms}</li>
        )}

        {!isPending &&
          platformItems.map(({ key, value, href }) => (
            <MultilingualLink
              lang={lang}
              key={key}
              href={href}
              isExternal
              className="text-white font-light text-md hover:text-gray-300 transition-colors"
            >
              {value}
            </MultilingualLink>
          ))}
      </ul>
    </div>
  );
}
