"use client";

import { Banner, SearchInput } from "@/components";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import Image from "next/image";
import React from "react";

export function LandingHero({
  hideSearchInput = false,
}: {
  hideSearchInput?: boolean;
}) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();

  const { placeholder } = locale.common.global.search;
  const { banner } = locale.web.landingPage;
  const title = banner.title;
  const description = banner.description;

  return (
    <Banner>
      <div
        className={cn(
          "lg:w-[83vw] w-full max-w-7xl mx-auto flex flex-col text-blue gap-6 items-center px-4 min-h-68 h-fit pb-20",
          "md:px-0 md:flex-row md:gap-3",
        )}
      >
        <Image
          src={"/images/DOS-Transparent-white.png"}
          alt={title}
          width={100}
          height={100}
          className="cursor-pointer"
          onClick={() => {
            push({
              href: WebRoutes.HOME_PAGE,
              options: { preserveParams: false },
            });
          }}
        />

        <div className="w-full font-normal">
          <h1 className="text-2xl font-bold pb-2 text-white text-center md:text-start">
            {title}
          </h1>
          <p className="text-gray-300 text-xl text-center md:text-start max-w-8xl">
            {description}
          </p>
        </div>

        {!hideSearchInput && (
          <SearchInput
            placeholder={placeholder}
            className="w-fit mx-auto md:mx-0 md:w-[80%]"
          />
        )}
      </div>
    </Banner>
  );
}
