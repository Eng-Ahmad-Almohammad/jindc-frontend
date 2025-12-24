"use client";

import { Banner } from "@/components";
import React from "react";

import { HeroTabs } from "../landing/hero-tabs";

export function TopicHeader({
  icon,
  title,
  description,
}: {
  icon?: string;
  title: string;
  description?: string;
}) {
  return (
    <>
      <Banner
        title={title}
        description={description ?? ""}
        icon={icon}
        titleClass="text-4xl font-normal text-green-2"
        descriptionClass="text-md font-normal text-gray-5"
      >
        <HeroTabs />
      </Banner>
    </>
  );
}
