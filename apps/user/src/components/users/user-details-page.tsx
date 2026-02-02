"use client";

import { useGetUserDetails } from "@/hooks";
import { Button, Skeleton } from "@heroui/react";
import { useDisclosure } from "@heroui/react";
import { UserRoutes } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { BreadcrumbsComponent, HeroCard } from "@workspace/ui";
import { useParams } from "next/navigation";
import React from "react";

import { AssignRolesModal } from "../roles/assign-roles-modal";

export function UserDetailsPage() {
  const params = useParams();
  const userId = params.userId as string;

  const { data: user, isPending } = useGetUserDetails({ userId });
  const { locale, lang } = useI18n();
  const assignRolesDisclosure = useDisclosure();

  const { userDetails } = locale.user.usersSettings;
  const { home } = locale.common.global.breadcrumbs;
  const { filters } = locale.user.usersSettings;

  const crumbs = [
    { route: UserRoutes.HOME_PAGE, title: home },
    {
      route: UserRoutes.USERS_SETTINGS_PAGE,
      title: filters?.users,
    },
    {
      route: UserRoutes.USER_DETAILS_PAGE.replace(
        "USER_ID",
        user?.data?.id ?? "",
      ),
      title: user?.data?.full_name ?? "",
    },
  ];

  const permissionsByRole =
    user?.data?.effective_permissions?.reduce<
      Record<string, { code: string; description: string }[]>
    >((acc, permission) => {
      permission?.source?.forEach((source) => {
        if (!acc[source]) acc[source] = [];

        acc[source].push({
          code: permission?.code ?? "",
          description:
            localize({ key: "description", lang, object: permission }) ?? "",
        });
      });

      return acc;
    }, {}) ?? {};

  const hasPermissions = Object.keys(permissionsByRole).length > 0;

  if (isPending) {
    return (
      <div className="flex flex-col gap-4 p-5">
        <Skeleton className="h-8 w-64 rounded" />
        <Skeleton className="h-40 rounded-lg" />
        <Skeleton className="h-32 rounded-lg" />
      </div>
    );
  }

  if (!user?.data) {
    return (
      <div className="p-5">
        <p className="text-default-500">User not found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <BreadcrumbsComponent crumbs={crumbs} />

      <HeroCard
        endContent={
          <Button
            size="sm"
            color="primary"
            onPress={assignRolesDisclosure.onOpen}
          >
            {userDetails.assignRoles}
          </Button>
        }
      >
        <h1 className="text-xl font-bold text-brand-steel">
          {userDetails.title}
        </h1>

        <div className="grid gap-2 mt-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-default-500">
              {userDetails.fullName}:
            </span>
            {user?.data?.full_name ?? ""}
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-default-500">
              {userDetails.email}:
            </span>
            {user?.data?.email ?? ""}
          </div>
        </div>
      </HeroCard>

      <h2 className="text-lg font-bold">{userDetails.permissionsByRole}</h2>

      {!hasPermissions && (
        <p className="text-default-500">{userDetails.noPermissions}</p>
      )}

      {hasPermissions && (
        <div className="flex flex-col gap-4">
          {Object.entries(permissionsByRole).map(([roleName, permissions]) => (
            <div key={roleName} className="p-4">
              <h3 className="mb-2 font-semibold">{roleName}</h3>

              <ul className="flex flex-col gap-1 list-disc list-inside">
                {permissions.map((p) => (
                  <li key={p?.code} className="text-sm">
                    {p?.description || p?.code}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <AssignRolesModal
        isOpen={assignRolesDisclosure.isOpen}
        onOpenChange={assignRolesDisclosure.onOpenChange}
        userId={user?.data?.id ?? ""}
        currentRoleIds={user?.data?.roles?.map((role) => role?.id ?? "") ?? []}
      />
    </div>
  );
}
