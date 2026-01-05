"use client";

import { Banner, SearchInput } from "@/components";
import { cn } from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import React from "react";

export function TopicHero({
  icon,
  title,
  description,
}: {
  icon?: string;
  title: string;
  description?: string;
}) {
  const LucideIcon = icon ? getLucideIconComponent(icon) : null;

  return (
    <Banner>
      <div
        className={cn(
          "w-5xl mx-auto flex flex-col gap-6 items-center px-4",
          "md:px-0 md:flex-row md:gap-3 text-blue",
        )}
      >
        {LucideIcon ? (
          <LucideIcon className="size-30 row-span-2 text-green-2" />
        ) : null}

        <div className="w-full font-normal ">
          <h1 className={"text-4xl font-normal text-green-2 pb-2"}>{title}</h1>
          <p className={"text-md font-normal text-gray-5"}>{description}</p>
        </div>

        <SearchInput className="w-full  md:w-[70%]" />
      </div>
    </Banner>
  );
}
