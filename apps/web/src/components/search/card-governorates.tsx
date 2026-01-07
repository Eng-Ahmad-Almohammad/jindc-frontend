"use client";

import { WebRoutes } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { Governorate } from "@workspace/types";
import { MultilingualLink } from "@workspace/ui";
import React, { Fragment } from "react";

export function CardGovernorates({
  governorates,
}: {
  governorates: Governorate[];
}) {
  const { lang } = useI18n();

  return (
    <div className="flex gap-1 flex-wrap">
      {governorates?.map((governorate, idx) => (
        <Fragment key={governorate.id}>
          <MultilingualLink
            href={WebRoutes.GOV_PAGE.replace("GOV_ID", governorate?.code || "")}
            lang={lang}
            className="underline"
          >
            <p>{localize({ key: "title", lang, object: governorate })}</p>
          </MultilingualLink>

          {idx !== governorates?.length - 1 && <span>,</span>}
        </Fragment>
      ))}
    </div>
  );
}
