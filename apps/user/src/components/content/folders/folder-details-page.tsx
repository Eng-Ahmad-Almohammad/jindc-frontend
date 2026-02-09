"use client";

import { DatasetsListings } from "@/components";
import { useI18n } from "@workspace/i18n";
import React, { Fragment } from "react";

export function FolderDetailsPage() {
  const { locale } = useI18n();
  const { hero } = locale.user.datasets;

  return (
    <Fragment>
      <h3 className="text-lg font-bold">{hero.title}</h3>

      <DatasetsListings type="all" />
    </Fragment>
  );
}
