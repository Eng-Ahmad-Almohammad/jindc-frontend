"use client";

import { DetailsCard, ViewerModal } from "@/components";
import { BASE_BACKEND_API } from "@/constants";
import { getPlacementDisplayLabel } from "@/utils";
import { Button, useDisclosure } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import type {
  Dashboard as DashboardType,
  ReviewPoolItem,
} from "@workspace/types";
import { EmbedDashboard } from "@workspace/ui";
import { FileText, Info, Link, Pin } from "lucide-react";
import React from "react";

export function Dashboard({ details }: { details: ReviewPoolItem }) {
  const { locale, lang } = useI18n();
  const { dashboardDetails, kpisTrendsPlacementTypes } =
    locale.user.applications;

  const content = (details?.content_object_detail ??
    null) as DashboardType | null;
  const providers =
    (
      content as DashboardType & {
        providers?: Array<{
          provider?: string;
          language?: string;
          embed_payload?: { html?: string };
        }>;
      }
    )?.providers ?? [];
  const preferredLanguages =
    lang === "ar"
      ? ["ar", "arabic"]
      : lang === "en"
        ? ["en", "english"]
        : [lang];
  const flourishProvider =
    providers.find(
      ({ provider, language }) =>
        provider === "flourish" &&
        !!language &&
        preferredLanguages.includes(language.toLowerCase()),
    ) ??
    providers.find(
      ({ provider, language }) =>
        provider === "flourish" && language === "multi",
    ) ??
    providers.find(({ provider }) => provider === "flourish");
  const flourishHtml = flourishProvider?.embed_payload?.html?.trim() || "";
  const supersetId =
    lang === "ar"
      ? content?.superset_dashboard_id_ar
      : content?.superset_dashboard_id_en;
  const dashboardId =
    flourishHtml || content?.id || details?.object_id || supersetId
      ? content?.id ?? details?.object_id ?? supersetId ?? "flourish-provider"
      : "";
  const { isOpen, onOpen, onClose } = useDisclosure({ defaultOpen: false });
  const handleViewDashboard = () => {
    onOpen();
  };

  const dashboardCards = [
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: dashboardDetails.name_en,
      content: content?.name_en ?? "—",
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: dashboardDetails.name_ar,
      content: content?.name_ar ?? "—",
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: dashboardDetails.description_en,
      content: content?.description_en ?? "—",
      isSpanned: true,
    },
    {
      icon: <FileText className="size-4 shrink-0" />,
      title: dashboardDetails.description_ar,
      content: content?.description_ar ?? "—",
      isSpanned: true,
    },
    {
      icon: <Pin className="size-4 shrink-0" />,
      title: dashboardDetails.placement,
      content: (
        <div>
          <div>
            {getPlacementDisplayLabel({
              placement: {
                entity_type: content?.entity_info?.type,
              },
              labels: kpisTrendsPlacementTypes,
              lang,
            })}
          </div>
          <div>
            {localize({ object: content?.entity_info, key: "name", lang }) ??
              ""}
          </div>
        </div>
      ),
      isSpanned: true,
    },
    {
      icon: <Link className="size-4 shrink-0" />,
      title:
        (dashboardDetails as { viewDashboard?: string }).viewDashboard ??
        "View Dashboard",
      content: (
        <Button
          size="sm"
          color="primary"
          variant="solid"
          startContent={<Link className="size-4" />}
          onPress={handleViewDashboard}
          isDisabled={!dashboardId}
        >
          {(dashboardDetails as { viewDashboard?: string }).viewDashboard ??
            "View Dashboard"}
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
        <Info className="size-5 shrink-0 text-default-500" />
        {dashboardDetails.title}
      </h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {dashboardCards?.map((card) => {
          const { isSpanned, ...cardProps } = card;
          return isSpanned ? (
            <div key={cardProps.title} className="sm:col-span-2">
              <DetailsCard {...cardProps} />
            </div>
          ) : (
            <DetailsCard key={cardProps.title} {...cardProps} />
          );
        })}
      </div>

      <ViewerModal
        isOpen={isOpen}
        onClose={onClose}
        title={dashboardDetails.title}
        size="5xl"
      >
        {isOpen && dashboardId && (
          <EmbedDashboard
            dashboardId={dashboardId}
            BASE_BACKEND_API={BASE_BACKEND_API}
            flourishHtml={flourishHtml}
          />
        )}
      </ViewerModal>
    </div>
  );
}
