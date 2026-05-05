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
import React, { useMemo, useState } from "react";

type FlourishProvider = {
  provider?: string;
  language?: string;
  embed_payload?: { html?: string };
};

export function Dashboard({ details }: { details: ReviewPoolItem }) {
  const { locale, lang } = useI18n();
  const { dashboardDetails, kpisTrendsPlacementTypes } =
    locale.user.applications;
  const { english: englishLabel, arabic: arabicLabel } =
    locale.common.global.lang;

  const content = (details?.content_object_detail ??
    null) as DashboardType | null;

  const { flourishHtmlEn, flourishHtmlAr, flourishFallbackHtml } =
    useMemo(() => {
      const providers =
        (
          content as DashboardType & {
            providers?: FlourishProvider[];
          }
        )?.providers ?? [];

      let en = "";
      let ar = "";
      let fallback = "";

      for (const p of providers) {
        if (p.provider !== "flourish") continue;

        const html = p.embed_payload?.html?.trim();
        if (!html) continue;

        const langKey = p.language?.toLowerCase() ?? "";

        if (!p.language) {
          fallback = fallback || html;
          continue;
        }

        if (langKey === "multi") {
          fallback = fallback || html;
          continue;
        }

        if (langKey === "en" || langKey === "english") en = en || html;
        if (langKey === "ar" || langKey === "arabic") ar = ar || html;
      }

      return {
        flourishHtmlEn: en,
        flourishHtmlAr: ar,
        flourishFallbackHtml: fallback,
      };
    }, [content]);

  const flourishHtmlEnResolved = flourishHtmlEn || flourishFallbackHtml;
  const flourishHtmlArResolved = flourishHtmlAr || flourishFallbackHtml;

  const supersetIdEn = content?.superset_dashboard_id_en;
  const supersetIdAr = content?.superset_dashboard_id_ar;

  const hasEnglishDashboard =
    Boolean(flourishHtmlEnResolved.trim()) || Boolean(supersetIdEn);
  const hasArabicDashboard =
    Boolean(flourishHtmlArResolved.trim()) || Boolean(supersetIdAr);

  const [modalLang, setModalLang] = useState<"en" | "ar" | null>(null);

  const flourishHtmlActive =
    modalLang === "en"
      ? flourishHtmlEnResolved
      : modalLang === "ar"
        ? flourishHtmlArResolved
        : "";

  const supersetIdActive =
    modalLang === "en" ? supersetIdEn : modalLang === "ar" ? supersetIdAr : "";

  const embedDashboardId =
    flourishHtmlActive.trim()
      ? content?.id ??
        details?.object_id ??
        supersetIdActive ??
        "flourish-provider"
      : supersetIdActive || "";

  const { isOpen, onOpen, onClose } = useDisclosure({ defaultOpen: false });

  const handleCloseViewer = () => {
    setModalLang(null);
    onClose();
  };

  const openViewer = ({ language }: { language: "en" | "ar" }) => {
    setModalLang(language);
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
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            color="primary"
            variant="solid"
            startContent={<Link className="size-4" />}
            onPress={() => openViewer({ language: "en" })}
            isDisabled={!hasEnglishDashboard}
          >
            {englishLabel}
          </Button>
          <Button
            size="sm"
            color="primary"
            variant="solid"
            startContent={<Link className="size-4" />}
            onPress={() => openViewer({ language: "ar" })}
            isDisabled={!hasArabicDashboard}
          >
            {arabicLabel}
          </Button>
        </div>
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
        onClose={handleCloseViewer}
        title={dashboardDetails.title}
        size="5xl"
      >
        {isOpen && modalLang && embedDashboardId && (
          <EmbedDashboard
            dashboardId={embedDashboardId}
            BASE_BACKEND_API={BASE_BACKEND_API}
            flourishHtml={flourishHtmlActive}
          />
        )}
      </ViewerModal>
    </div>
  );
}
