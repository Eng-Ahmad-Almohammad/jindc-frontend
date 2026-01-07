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
          "lg:w-[83vw] w-full max-w-7xl mx-auto flex flex-col text-blue gap-6 items-center px-4 min-h-68 h-fit pb-20",
          "md:px-0 md:flex-row md:gap-3",
        )}
      >
        {LucideIcon ? (
          <LucideIcon className="size-30 row-span-2 text-green-2" />
        ) : null}

        <div className="w-full font-normal ">
          <h1 className={"text-4xl font-normal text-green-2 pb-2"}>{title}</h1>
          <p className={"text-md font-normal text-gray-5"}>{description}</p>
        </div>

        <SearchInput className="w-fit mx-auto md:mx-0 md:w-[80%]" />
      </div>
    </Banner>
  );
}
