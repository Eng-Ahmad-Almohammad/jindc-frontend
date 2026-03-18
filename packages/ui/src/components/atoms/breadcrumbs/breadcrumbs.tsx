"use client";

import { BreadcrumbItem, Breadcrumbs, cn } from "@heroui/react";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { BreadcrumbsComponentProps } from "@workspace/ui";
import { join } from "path";
import React from "react";

export function BreadcrumbsComponent({
  className,
  crumbs = [],
  ...props
}: BreadcrumbsComponentProps) {
  const { lang } = useI18n();
  const { push } = useCustomRouter();

  return (
    <Breadcrumbs
      color="primary"
      className={cn("me-auto my-5 flex w-full", className)}
      {...props}
    >
      {crumbs?.map(({ route, title, isDisabled }) => (
        <BreadcrumbItem
          key={title}
          href={join(`/${lang}`, route)}
          className="font-bold"
          isDisabled={isDisabled}
          onPress={
            isDisabled
              ? undefined
              : (event) =>
                  push({
                    href: route,
                    options: { preserveParams: false },
                    event,
                  })
          }
          onClick={(e) => !isDisabled && e.preventDefault()}
        >
          {title}
        </BreadcrumbItem>
      ))}
    </Breadcrumbs>
  );
}
