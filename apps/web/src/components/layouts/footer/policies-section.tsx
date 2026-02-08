"use client";

import { BASE_BACKEND_API } from "@/constants";
import { Skeleton } from "@heroui/react";
import { WebRoutes, paginationLimit } from "@workspace/constants";
import {
  useGetPolicies,
  useGetRightToAccessInformation,
} from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { MultilingualLink } from "@workspace/ui";
import React, { useMemo } from "react";

type Tool = {
  key: string;
  value: string | null | undefined;
  href: WebRoutes | null | undefined;
};

export function PoliciesSection() {
  const { locale, lang } = useI18n();

  const { policies } = locale.web.footer;
  const { rightToInformation } = locale.web.footer;

  const { data: policiesData, isPending: isPoliciesPending } = useGetPolicies({
    BASE_BACKEND_API: BASE_BACKEND_API,
    page: 1,
    pageSize: paginationLimit?.policies,
    isPublic: true,
  });

  const {
    data: rightToAccessInformationData,
    isPending: isRightToAccessInformationPending,
  } = useGetRightToAccessInformation({
    BASE_BACKEND_API: BASE_BACKEND_API,
    isPublic: true,
  });

  const policiesItems = useMemo(() => {
    const array: Tool[] = [];

    const policiesItems = (policiesData?.data || []).map(
      ({ slug, ...rest }) =>
        ({
          key: slug,
          value: localize({ key: "title", lang, object: rest }),
          href: WebRoutes.POLICIES_PAGE.replace("POLICY_SLUG", slug || ""),
        }) as Tool,
    );

    const rightToAccessInformationItems = (
      rightToAccessInformationData?.data || []
    ).map(
      ({ id, url }) =>
        ({
          key: id,
          value: rightToInformation,
          href: url,
        }) as Tool,
    );

    array.push(...policiesItems);
    array.push(...rightToAccessInformationItems);

    return array;
  }, [policiesData, rightToInformation, rightToAccessInformationData, lang]);

  const isPending = isPoliciesPending || isRightToAccessInformationPending;

  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
        {policies}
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

        {policiesItems?.map(({ key, value, href }) => (
          <li key={key}>
            <MultilingualLink
              lang={lang}
              href={href || WebRoutes.HOME_PAGE}
              isExternal={href?.startsWith("http")}
              className="text-white font-light text-md hover:text-gray-300 transition-colors"
            >
              {value}
            </MultilingualLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
