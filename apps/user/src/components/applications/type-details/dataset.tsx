"use client";
import { DetailsCard } from "@/components";
import { Button, Chip } from "@heroui/react";
import { WebRoutes } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import type { Dataset as DatasetType, ReviewPoolItem } from "@workspace/types";
import { Info, Link, Pin, Table2 } from "lucide-react";
import React from "react";

export function Dataset({ details }: { details: ReviewPoolItem }) {
  const { locale, lang } = useI18n();
  const { datasetDetails } = locale.user.applications;
  const content = (details?.content_object_detail ?? null) as
    | (DatasetType & {
        superset_id?: string | number;
      })
    | null;

  const columns = content?.selected_columns ?? [];

  const datasetId =
    (
      content?.superset_id ??
      content?.superset_dataset_id ??
      details.object_id
    )?.toString() ?? "";

  const handleViewTable = () => {
    if (!datasetId) return;
    const path = WebRoutes.FLEXMONSTER_PAGE.replace("DASHBOARD_ID", datasetId);
    const href = `/${lang}${path}`;
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const datasetCards: {
    icon: React.ReactElement;
    title: string;
    content: React.ReactNode;
    isSpanned?: boolean;
  }[] = [
    {
      icon: <Table2 className="size-4 shrink-0" />,
      title: datasetDetails.tableName,
      content:
        localize({
          object: content ?? undefined,
          key: "name",
          lang,
        }) ?? "—",
    },
    {
      icon: <Pin className="size-4 shrink-0" />,
      title: datasetDetails.placement,
      content: (
        <div>
          <div>
            {localize({
              object: content?.node_hierarchy,
              key: "title",
              lang,
            }) ?? ""}
          </div>
          <div>
            {localize({
              object: content?.node_hierarchy?.parent,
              key: "title",
              lang,
            }) ?? ""}
          </div>
        </div>
      ),
    },
    {
      icon: <Table2 className="size-4 shrink-0" />,
      title: datasetDetails.columns,
      content:
        columns.length === 0 ? (
          <span className="text-xs text-default-500">—</span>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {columns?.map((column) => (
              <li key={column.name}>
                <Chip size="sm" variant="flat" color="primary">
                  {column.name} — {column.label}
                </Chip>
              </li>
            ))}
          </ul>
        ),
    },
    {
      icon: <Link className="size-4 shrink-0" />,
      title: datasetDetails.viewTable,
      content: (
        <Button
          size="sm"
          color="primary"
          variant="solid"
          startContent={<Link className="size-4" />}
          onPress={handleViewTable}
          isDisabled={!datasetId}
        >
          {datasetDetails.viewTable}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Info className="size-5 shrink-0 text-default-500" />
        {datasetDetails.title}
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {datasetCards?.map((card) => {
          return <DetailsCard key={card.title} {...card} />;
        })}
      </div>
    </div>
  );
}
