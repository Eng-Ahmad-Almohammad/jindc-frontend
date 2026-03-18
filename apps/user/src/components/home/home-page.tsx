"use client";

import { isAuthorized } from "@/auth";
import { useAuthStore } from "@/stores";
import { UserRoutes } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { HeroCard } from "@workspace/ui";
import {
  BookOpen,
  Building2,
  Calendar,
  Crown,
  ExternalLink,
  FileText,
  Inbox,
  LayoutTemplate,
  LucideIcon,
  MapPin,
  Shield,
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
  | "noteManagement"
  | "users"
  | "roles"
  | "platforms"
  | "applications"
  | "organization";

interface RouteConfig {
  key: RouteKey;
  route: UserRoutes;
  icon: LucideIcon;
}

export function HomePage() {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const { title, routes: routeNames } = locale.user.home;

  const canAccessOrganization = useMemo(
    () =>
      isAuthorized({
        permissions: [
          "applications.directorate.read_directorate",
          "applications.directorate.write_directorate",
          "applications.department.read_department",
          "applications.department.write_department",
        ],
        permissionsMatrix,
        operation: "or",
      }),
    [permissionsMatrix],
  );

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
        key: "noteManagement",
        route: UserRoutes.NOTE_MANAGEMENT_PAGE,
        icon: FileText,
      },
      {
        key: "platforms",
        route: UserRoutes.PLATFORMS_PAGE,
        icon: ExternalLink,
      },
      {
        key: "users",
        route: UserRoutes.USERS_SETTINGS_PAGE,
        icon: UserCircle,
      },
      {
        key: "roles",
        route: UserRoutes.ROLES_SETTINGS_PAGE,
        icon: Shield,
      },
      {
        key: "applications",
        route: UserRoutes.APPLICATIONS_PAGE,
        icon: Inbox,
      },
      ...(canAccessOrganization
        ? [
            {
              key: "organization" as const,
              route: UserRoutes.ORGANIZATION_PAGE,
              icon: Building2,
            },
          ]
        : []),
    ];

    return routes;
  }, [canAccessOrganization]);

  const items: RouterCardItem[] = routeConfigs?.map((config) => ({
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
