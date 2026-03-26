"use client";

import { isAuthorized } from "@/auth";
import { DirectorateCard, DirectorateFormModal } from "@/components/";
import { useGetDirectorates } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Button, Skeleton } from "@heroui/react";
import { useDisclosure } from "@heroui/react";
import { Filter, useFilters } from "@js-empire/emperor-ui";
import { paginationLimit } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Directorate } from "@workspace/types";
import {
  HeroCard,
  PaginationComponent,
  UnauthorizedAlert,
} from "@workspace/ui";
import { Plus } from "lucide-react";
import React, { useMemo, useState } from "react";

export function DirectoratesListings() {
  const { locale } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const [page, setPage] = useState(1);
  const createDisclosure = useDisclosure();
  const { filters } = useFilters<{ is_active?: boolean; search?: string }>();

  const { canReadDirectorate, canWriteDirectorate } = useMemo(
    () => ({
      canReadDirectorate: isAuthorized({
        permissions: ["applications.directorate.read_directorate"],
        permissionsMatrix,
      }),
      canWriteDirectorate: isAuthorized({
        permissions: ["applications.directorate.write_directorate"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );

  const { data, isPending, isRefetching } = useGetDirectorates({
    page,
    limit: paginationLimit.directorates,
    is_active: filters?.is_active,
    search: filters?.search,
  });

  const { directorates, createDirectorate } = locale.user.organization;
  const { empty } = locale.common.global;

  const results = data?.data?.results ?? [];
  const count = data?.data?.count ?? 0;
  const isEmpty = !isPending && !isRefetching && results.length === 0;

  const isActiveOptions = [
    { key: "all", label: locale.common.global.workflowStatus?.label ?? "All" },
    {
      key: "true",
      label: locale.user.usersSettings.rolesSettings.roleCard.active,
    },
    {
      key: "false",
      label: locale.user.usersSettings.rolesSettings.roleCard.inactive,
    },
  ];

  if (!canReadDirectorate && !canWriteDirectorate) return <UnauthorizedAlert />;

  return (
    <div className="flex flex-col gap-4">
      <HeroCard
        endContent={
          <section className="flex w-full gap-5 items-end justify-end flex-wrap">
            <Filter
              paramKey="search"
              type="search"
              className="w-fit min-w-[180px]"
              searchProps={{
                size: "sm",
                label: locale.common.global.search?.placeholder,
                placeholder: locale.common.global.search?.placeholder,
              }}
            />

            <Filter
              paramKey="is_active"
              type="select"
              options={isActiveOptions}
              className="w-fit"
              selectProps={{
                size: "sm",
                className: "max-w-[180px]",
                label: locale.user.usersSettings.filters.isActive,
                placeholder: locale.user.usersSettings.filters.isActive,
              }}
            />

            {canWriteDirectorate && (
              <Button
                size="sm"
                startContent={<Plus />}
                color="primary"
                onPress={createDisclosure.onOpen}
              >
                {createDirectorate}
              </Button>
            )}
          </section>
        }
      >
        <h1 className="text-xl font-bold text-brand-steel">{directorates}</h1>
      </HeroCard>

      <menu className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {(isPending || isRefetching) && (
          <>
            {Array.from({ length: paginationLimit.directorates })?.map(
              (_, index) => (
                <Skeleton key={index} className="min-h-32 rounded-lg" />
              ),
            )}
          </>
        )}

        {isEmpty && (
          <p className="col-span-full mx-auto my-10 text-center text-default-500">
            {empty?.directorates}
          </p>
        )}

        {!isEmpty &&
          results?.map((directorate: Directorate) => (
            <DirectorateCard
              key={directorate?.id}
              directorate={directorate}
              showEditButton={canWriteDirectorate}
            />
          ))}
      </menu>

      <PaginationComponent
        totalRecords={count}
        page={page}
        pageSize={paginationLimit.directorates}
        setPage={setPage}
      />

      {canWriteDirectorate && (
        <DirectorateFormModal
          isOpen={createDisclosure.isOpen}
          onOpenChange={createDisclosure.onOpenChange}
          onClose={createDisclosure.onClose}
          action="create"
        />
      )}
    </div>
  );
}
