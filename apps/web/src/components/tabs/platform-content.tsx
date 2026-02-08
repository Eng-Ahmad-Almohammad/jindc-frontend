"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useGetPlatforms } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { MultilingualLink } from "@workspace/ui";

export function PlatformContent() {
  const { lang } = useI18n();

  const { data: platforms } = useGetPlatforms({
    BASE_BACKEND_API,
    isPublic: true,
  });

  return (
    <div className="grid grid-cols-3 lg:grid-cols-4 gap-3 justify-between text-lg">
      {platforms?.data?.map(({ id, url, ...rest }) => (
        <div key={id} className="w-full">
          <MultilingualLink
            preserveParams={false}
            lang={lang}
            href={url}
            isExternal
            className="hover:underline transition-colors text-white rounded px-2 py-1 -mx-2 -my-1 text-lg"
          >
            {localize({ key: "name", lang, object: rest })}
          </MultilingualLink>
        </div>
      ))}
    </div>
  );
}
