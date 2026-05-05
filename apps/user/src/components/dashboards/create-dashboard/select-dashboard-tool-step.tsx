"use client";

import { useDashboardStore } from "@/stores";
import { Card, CardBody, CardHeader } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { BarChart } from "lucide-react";
import React from "react";

export function SelectDashboardToolStep() {
  const { locale } = useI18n();
  const {
    appendToDashboardDraft,
    removeFromDashboardDraft,
    setIsSafeToNavigate,
    dashboardDraft,
  } = useDashboardStore();

  const addNewDashboard = locale.user.dashboards
    .addNewDashboard as typeof locale.user.dashboards.addNewDashboard & {
    selectDashboardTool: string;
    supersetTool: string;
    floreshTool: string;
  };

  const selectedTool = dashboardDraft?.dashboard_tool;

  const handleSelectTool = ({ tool }: { tool: "superset" | "floresh" }) => {
    appendToDashboardDraft({ dashboard_tool: tool });

    if (tool === "superset") {
      removeFromDashboardDraft("floresh_empeded_url_en");
      removeFromDashboardDraft("floresh_empeded_url_ar");
    } else {
      removeFromDashboardDraft("superset_dashboard_id_ar");
      removeFromDashboardDraft("superset_dashboard_id_en");
      removeFromDashboardDraft("superset_dashboard_title_ar");
      removeFromDashboardDraft("superset_dashboard_title_en");
    }

    setIsSafeToNavigate(true);
  };

  return (
    <section className="mt-5 flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-brand-steel">
        {addNewDashboard.selectDashboardTool}
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card
          isPressable
          shadow="sm"
          className="min-h-40 transition-all hover:scale-[1.02] hover:shadow-md"
          classNames={{
            base:
              selectedTool === "superset"
                ? "border-2 border-primary bg-primary/5"
                : "border border-default-200",
          }}
          onPress={() => handleSelectTool({ tool: "superset" })}
        >
          <CardHeader className="flex items-center justify-center pt-6">
            <div className="flex size-14 items-center justify-center rounded-full bg-primary/10">
              <BarChart className="size-7 text-primary" />
            </div>
          </CardHeader>
          <CardBody className="flex items-center justify-center text-center text-lg font-semibold">
            {addNewDashboard.supersetTool}
          </CardBody>
        </Card>

        <Card
          isPressable
          shadow="sm"
          className="min-h-40 transition-all hover:scale-[1.02] hover:shadow-md"
          classNames={{
            base:
              selectedTool === "floresh"
                ? "border-2 border-primary bg-primary/5"
                : "border border-default-200",
          }}
          onPress={() => handleSelectTool({ tool: "floresh" })}
        >
          <CardHeader className="flex items-center justify-center pt-6">
            <div className="flex size-14 items-center justify-center rounded-full bg-primary/10">
              <BarChart className="size-7 text-primary" />
            </div>
          </CardHeader>
          <CardBody className="flex items-center justify-center text-center text-lg font-semibold">
            {addNewDashboard.floreshTool}
          </CardBody>
        </Card>
      </div>
    </section>
  );
}
