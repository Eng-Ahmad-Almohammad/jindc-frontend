"use client";

import { Banner, SearchInput } from "@/components";
import { useI18n } from "@workspace/i18n";
import { cn } from "@workspace/ui";
import Image from "next/image";
import React from "react";

export function LandingHero() {
  const { locale } = useI18n();
  const { placeholder } = locale.common.global.search;
  const { banner } = locale.web.landingPage;

  const title = banner.title;
  const description = banner.description;
  const titleClass = "font-bold text-white";
  const descriptionClass = " text-gray-300";

  return (
    <Banner>
      <div
        className={cn(
          "w-5xl mx-auto flex flex-col gap-6 items-center px-4",
          "md:px-0 md:flex-row md:gap-3 text-blue",
        )}
      >
        <Image
          src={"/images/DOS-Color-Transparent.png"}
          alt={title}
          width={150}
          height={150}
        />

        <div className="w-full font-normal ">
          <h1 className={cn("text-2xl font-bold pb-2", titleClass)}>{title}</h1>
          <p className={cn("text-xl", descriptionClass)}>{description}</p>
        </div>

        <SearchInput placeholder={placeholder} className="w-full  md:w-[70%]" />
      </div>
    </Banner>
  );
}
