"use client";

import { BreadcrumbItem, Breadcrumbs, cn } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponentProps } from "@workspace/ui";
import React from "react";

export function BreadcrumbsComponent({
  className,
  crumbs = [],
  ...props
}: BreadcrumbsComponentProps) {
  const { lang } = useI18n();

  return (
    <Breadcrumbs
      color="primary"
      className={cn("me-auto my-5 flex w-full", className)}
      {...props}
    >
      {crumbs?.map(({ route, title, isDisabled }) => (
        <BreadcrumbItem
          key={title}
          href={`/${lang}${route}`}
          className="font-bold"
          isDisabled={isDisabled}
        >
          {title}
        </BreadcrumbItem>
      ))}
    </Breadcrumbs>
  );
}
