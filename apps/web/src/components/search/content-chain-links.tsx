"use client";

import { SearchObjectType } from "@/types";
import { WebRoutes } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { ContentResource, Governorate, Topic } from "@workspace/types";
import { MultilingualLink } from "@workspace/ui";
import { ReactNode, useMemo } from "react";

export function ContentChainLinks({
  resource,
  accumulator = "",
}: {
  resource?: ContentResource & {
    type?: SearchObjectType;
  };
  accumulator?: ReactNode;
}) {
  const { lang } = useI18n();

  const title = localize({
    key: "title",
    lang,
    object: resource,
  });

  const name = localize({
    key: "name",
    lang,
    object: resource,
  });

  const href: string = useMemo(() => {
    if (resource?.type === "topic")
      return WebRoutes.TOPIC_PAGE.replace("TOPIC_ID", resource?.id as string);

    if (resource?.type === "section")
      return WebRoutes.SECTION_PAGE?.replace(
        "TOPIC_ID",
        (resource?.parent as Topic)?.id as string,
      )?.replace("SECTION_ID", resource?.id as string);

    if (resource?.type === "mainpage") return WebRoutes.HOME_PAGE;

    if (resource?.type === "governorate")
      return WebRoutes.GOV_PAGE.replace(
        "GOV_ID",
        (resource as Governorate)?.code ?? "",
      );

    return "#";
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resource, lang]);

  const newAccumulator = (
    <span>
      {href !== "#" ? (
        <MultilingualLink href={href} lang={lang} className="underline">
          {title || name || ""}
        </MultilingualLink>
      ) : (
        <span>{title || name || ""}</span>
      )}

      {accumulator ? (
        <span>
          <span>{" / "}</span>
          <span>{accumulator}</span>
        </span>
      ) : null}
    </span>
  );

  if (resource?.parent) {
    return (
      <ContentChainLinks
        resource={
          resource?.parent as ContentResource & { type?: SearchObjectType }
        }
        accumulator={newAccumulator}
      />
    );
  }

  return newAccumulator;
}
