"use client";

import { BASE_BACKEND_API } from "@/constants";
import { Skeleton } from "@heroui/react";
import { useGetSocialMediaLinks } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { getLucideIconComponent } from "@workspace/utils";
import React from "react";

export function SocialMediaList() {
  const { data: socialMediaLinks, isPending } = useGetSocialMediaLinks({
    BASE_BACKEND_API: BASE_BACKEND_API,
    isPublic: true,
  });
  const { locale } = useI18n();

  const { contactLinks } = locale.web.footer;

  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-base font-bold mb-4 pb-2 border-b border-white/50">
        {contactLinks}
      </h4>

      <ul className="flex items-center flex-wrap gap-2">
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

        {socialMediaLinks?.data?.map(({ id, url, icon }) => {
          const Icon = getLucideIconComponent(icon);

          if (!Icon) return null;

          return (
            <li
              key={id}
              className="size-10 p-3 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors dark:bg-dark-gray-2 "
            >
              <a href={url} target="_blank" rel="noopener noreferrer">
                <Icon />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
