"use client";

import { BASE_BACKEND_API } from "@/constants";
import { Skeleton } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { useGetHelpCenter, useGetInstructions } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { MultilingualLink } from "@workspace/ui";
import React, { useMemo } from "react";

type Tool = {
  key: string;
  value: string | null | undefined;
  href: WebRoutes | null | undefined;
};

export function ToolsSection() {
  const { locale, lang } = useI18n();

  const { toolsAndServices, faq } = locale.web.footer;

  const { data: instructions, isPending: isInstructionsPending } =
    useGetInstructions({
      BASE_BACKEND_API: BASE_BACKEND_API,
      isPublic: true,
    });
  const { data: helpCenter, isPending: isHelpCenterPending } = useGetHelpCenter(
    {
      BASE_BACKEND_API: BASE_BACKEND_API,
      isPublic: true,
    },
  );

  const tools = useMemo(() => {
    const array: Tool[] = [];

    const instructionsItems = (instructions?.data || []).map(
      ({ id, ...rest }) =>
        ({
          key: id,
          value: localize({ key: "text", lang, object: rest }),
          href: null,
        }) as Tool,
    );

    const helpCenterItems = (helpCenter?.data || []).map(
      ({ id, ...rest }) =>
        ({
          key: id,
          value: localize({ key: "name", lang, object: rest }),
          href: null,
        }) as Tool,
    );

    const faqItem = {
      key: "faq",
      value: faq,
      href: WebRoutes.FAQ_PAGE,
    } as Tool;

    array.push(...instructionsItems, ...helpCenterItems, faqItem);

    return array;
  }, [instructions, helpCenter, faq, lang]);

  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
        {toolsAndServices}
      </h4>

      <ul className="flex flex-col gap-2">
        {isInstructionsPending ||
          (isHelpCenterPending && (
            <>
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className="h-4 w-full bg-white/20 opacity-50 rounded-md"
                />
              ))}
            </>
          ))}

        {tools.map(({ key, value, href }) => (
          <li key={key}>
            <MultilingualLink
              lang={lang}
              href={href || WebRoutes.HOME_PAGE}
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
