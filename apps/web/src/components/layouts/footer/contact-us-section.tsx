"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useGetContactUs } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import React, { useMemo } from "react";

export function ContactUsSection() {
  const { locale, lang } = useI18n();

  const { contactUs, address, phone, email, workingHours, workingDays } =
    locale.web.footer;

  const { data: contactUsData } = useGetContactUs({
    BASE_BACKEND_API: BASE_BACKEND_API,
    isPublic: true,
  });

  const items = useMemo(() => {
    const item = contactUsData?.data?.[0] || {};

    return [
      {
        key: "address",
        value: `${address} ${localize({ key: "address", lang, object: item }) || "--"}`,
      },
      {
        key: "phone",
        value: `${phone} ${item.phone_number || "--"}`,
        href: `tel:${item.phone_number}`,
      },
      {
        key: "email",
        value: `${email} ${item.email || "--"}`,
        href: `mailto:${item.email}`,
      },
      {
        key: "working_hours",
        value: `${workingHours} ${item.working_hours || "--"}`,
      },
      {
        key: "working_days",
        value: `${workingDays}: ${localize({ key: "working_days", lang, object: item }) || "--"}`,
      },
    ];
  }, [contactUsData, address, phone, email, workingHours, workingDays, lang]);

  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
        {contactUs}
      </h4>

      <ul className="flex flex-col gap-2">
        {items.map(({ key, value, href }) => (
          <li key={key}>
            {href ? (
              <a
                href={href || undefined}
                target={href ? "_blank" : undefined}
                rel={href ? "noopener noreferrer" : undefined}
                className="text-white font-light text-md hover:text-gray-300 transition-colors"
              >
                {value}
              </a>
            ) : (
              value
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
