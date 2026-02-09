"use client";

import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { HeroCard } from "@workspace/ui";
import {
  BookOpen,
  Calendar,
  ChartNoAxesCombined,
  Crown,
  ExternalLink,
  FileText,
  Hash,
  LayoutTemplate,
  LucideIcon,
  MapPin,
  UserCircle,
} from "lucide-react";
import React from "react";

import { RouterCardItem, RouterCards } from "./router-cards";

type RouteKey =
  | "footerConfig"
  | "calendarConfig"
  | "kingdomDetails"
  | "governorates"
  | "topics"
  | "kpis"
  | "dashboards"
  | "datasets"
  | "charts"
  | "clock"
  | "noteManagement"
  | "users"
  | "platforms";

interface RouteConfig {
  key: RouteKey;
  route: UserRoutes;
  icon: LucideIcon;
}

const routeConfigs: RouteConfig[] = [
  {
    key: "kingdomDetails",
    route: UserRoutes.KINGDOM_KPIS_PAGE,
    icon: Crown,
  },
  {
    key: "governorates",
    route: UserRoutes.GOVERNORATES_PAGE,
    icon: MapPin,
  },
  {
    key: "footerConfig",
    route: UserRoutes.FOOTER_TOOLS_PAGE,
    icon: LayoutTemplate,
  },
  {
    key: "calendarConfig",
    route: UserRoutes.CALENDAR_CONFIG_PAGE,
    icon: Calendar,
  },
  {
    key: "topics",
    route: UserRoutes.TOPICS_PAGE,
    icon: BookOpen,
  },
  {
    key: "charts",
    route: UserRoutes.LINEAR_DASHBOARDS_PAGE,
    icon: ChartNoAxesCombined,
  },
  {
    key: "clock",
    route: UserRoutes.CLOCK_PAGE,
    icon: Hash,
  },
  {
    key: "noteManagement",
    route: UserRoutes.NOTE_MANAGEMENT_PAGE,
    icon: FileText,
  },
  {
    key: "users",
    route: UserRoutes.USERS_SETTINGS_PAGE,
    icon: UserCircle,
  },
  {
    key: "platforms",
    route: UserRoutes.PLATFORMS_PAGE,
    icon: ExternalLink,
  },
];

export function HomePage() {
  const { locale } = useI18n();
  const { title, routes: routeNames } = locale.user.home;

  const items: RouterCardItem[] = routeConfigs.map((config) => ({
    key: config.key,
    route: config.route,
    icon: config.icon,
    label: routeNames[config.key],
  }));

  return (
    <div className="flex flex-col gap-10 p-10">
      <HeroCard>
        <h1 className="text-xl font-bold text-brand-steel">{title}</h1>
      </HeroCard>

      <RouterCards items={items} />
    </div>
  );
}
