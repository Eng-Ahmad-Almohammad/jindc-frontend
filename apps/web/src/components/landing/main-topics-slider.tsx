"use client";

import { useI18n } from "@workspace/i18n";
import React from "react";

export function MainTopicsSlider() {
  const { locale } = useI18n();

  const { mainTopics } = locale.web.landingPage;

  return (
    <section className="flex flex-col mt-5">
      <h2 className="font-bold text-xl text-black-1 rounded-2xl dark:text-gray-6">
        {mainTopics}
      </h2>
    </section>
  );
}
