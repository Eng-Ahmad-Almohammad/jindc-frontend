"use client";

import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { HeroCard } from "@workspace/ui";
import {
  BookOpen,
  Calendar,
  Crown,
  LayoutTemplate,
  LucideIcon,
  MapPin,
} from "lucide-react";
import React from "react";

import { RouterCardItem, RouterCards } from "./router-cards";

type RouteKey =
  | "footerConfig"
  | "calendarConfig"
  | "kingdomDetails"
  | "governorates"
  | "topics";

interface RouteConfig {
  key: RouteKey;
  route: UserRoutes;
  icon: LucideIcon;
}

const routeConfigs: RouteConfig[] = [
  {
    key: "topics",
    route: UserRoutes.TOPICS_PAGE,
    icon: BookOpen,
  },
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
    route: UserRoutes.FOOTER_CONFIG_PAGE,
    icon: LayoutTemplate,
  },
  {
    key: "calendarConfig",
    route: UserRoutes.CALENDAR_CONFIG_PAGE,
    icon: Calendar,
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
