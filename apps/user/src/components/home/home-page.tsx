"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore } from "@/stores";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { HeroCard } from "@workspace/ui";
import {
  BookOpen,
  Calendar,
  ChartNoAxesCombined,
  ChartPie,
  Crown,
  ExternalLink,
  FileText,
  LayoutDashboard,
  LayoutTemplate,
  LucideIcon,
  MapPin,
  Table,
  UserCircle,
} from "lucide-react";
import React, { useMemo } from "react";

import { RouterCardItem, RouterCards } from "./router-cards";

type RouteKey =
  | "footerConfig"
  | "calendarConfig"
  | "kingdomDetails"
  | "governorates"
  | "topics"
  | "kpis"
  | "dashboards"
  | "tables"
  | "charts"
  | "noteManagement"
  | "users"
  | "platforms";

interface RouteConfig {
  key: RouteKey;
  route: UserRoutes;
  icon: LucideIcon;
}

export function HomePage() {
  const { locale } = useI18n();
  const { title, routes: routeNames } = locale.user.home;
  const { permissionsMatrix } = useAuthStore();

  const routeConfigs: RouteConfig[] = useMemo(() => {
    const routes: RouteConfig[] = [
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
        key: "kpis",
        route: UserRoutes.KPIS_PAGE,
        icon: ChartPie,
      },
      {
        key: "dashboards",
        route: UserRoutes.DASHBOARDS_UNPUBLISHED_PAGE,
        icon: LayoutDashboard,
      },
      {
        key: "tables",
        route: UserRoutes.DATASETS_UNPUBLISHED_PAGE,
        icon: Table,
      },
      {
        key: "charts",
        route: UserRoutes.LINEAR_DASHBOARDS_PAGE,
        icon: ChartNoAxesCombined,
      },
      {
        key: "noteManagement",
        route: UserRoutes.NOTE_MANAGEMENT_PAGE,
        icon: FileText,
      },
      {
        key: "platforms",
        route: UserRoutes.PLATFORMS_PAGE,
        icon: ExternalLink,
      },
    ];

    const canViewUsers = isAuthorized({
      permissions: ["identity.user.read_user"],
      permissionsMatrix,
      operation: "or",
    });

    const canViewRoles = isAuthorized({
      permissions: ["identity.role.read_role"],
      permissionsMatrix,
      operation: "or",
    });

    if (canViewUsers || canViewRoles) {
      routes.push({
        key: "users",
        route: canViewUsers
          ? UserRoutes.USERS_SETTINGS_PAGE
          : UserRoutes.ROLES_SETTINGS_PAGE,
        icon: UserCircle,
      });
    }

    return routes;
  }, [permissionsMatrix]);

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
