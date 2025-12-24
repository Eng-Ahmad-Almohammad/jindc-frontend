"use client";

import { HeroTabs } from "@/components";
import { Banner } from "@/components";
import { useI18n } from "@workspace/i18n";
import React from "react";

export function Hero() {
  const { locale } = useI18n();
  const { banner } = locale.web.landingPage;
  return (
    <Banner
      image="/images/DOS-white.svg"
      
      title={banner.title}
      description={banner.description}
      titleClass="font-bold text-white"
      descriptionClass=" text-gray-300"
    >
      <HeroTabs />
    </Banner>
  );
}
