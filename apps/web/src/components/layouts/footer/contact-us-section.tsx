"use client";

import { BASE_BACKEND_API } from "@/constants";
import { Skeleton } from "@heroui/react";
import { useGetContactUs } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import React, { useMemo } from "react";

export function ContactUsSection() {
  const { locale, lang } = useI18n();

  const { contactUs } = locale.web.footer;

  const { data: contactUsData, isPending } = useGetContactUs({
    BASE_BACKEND_API: BASE_BACKEND_API,
    isPublic: true,
  });

  const items = useMemo(() => {
    const item = contactUsData?.data?.[0] || {};

    return [
      {
        key: "address",
        value: localize({ key: "address", lang, object: item }),
      },
      {
        key: "phone",
        value: item.phone_number,
        href: `tel:${item.phone_number}`,
      },
      {
        key: "email",
        value: item.email,
        href: `mailto:${item.email}`,
      },
      {
        key: "working_hours",
        value: item.working_hours,
      },
      {
        key: "working_days",
        value: localize({ key: "working_days", lang, object: item }),
      },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contactUsData]);

  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
        {contactUs}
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

        {items.map(({ key, value, href }) => (
          <li key={key}>
            <a
              href={href || undefined}
              target={href ? "_blank" : undefined}
              rel={href ? "noopener noreferrer" : undefined}
              className="text-white font-light text-md hover:text-gray-300 transition-colors"
            >
              {value}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
