"use client";

import { useI18n } from "@workspace/i18n";
import React from "react";

export function ReopenApplicationsTab() {
  const { locale } = useI18n();
  const { title } = locale.user.servicesSettings.reopenApplications;

  return (
    <section className="flex flex-col gap-4 px-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-muted-foreground">
        Content for Reopen Applications settings.
      </p>
    </section>
  );
}
