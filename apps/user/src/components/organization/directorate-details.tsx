"use client";

import { isAuthorized } from "@/auth";
import {
  DepartmentCard,
  DepartmentFormModal,
  DirectorateFormModal,
  IsActiveChip,
} from "@/components";
import { useGetDepartments, useGetDirectorateDetails } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Button, Skeleton } from "@heroui/react";
import { useDisclosure } from "@heroui/react";
import { Filter, useFilters } from "@js-empire/emperor-ui";
import { paginationLimit } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { Department } from "@workspace/types";
import {
  HeroCard,
  PaginationComponent,
  UnauthorizedAlert,
} from "@workspace/ui";
import { Building2, Pencil, Plus } from "lucide-react";
import { useParams } from "next/navigation";
import React, { useMemo, useState } from "react";

export function DirectorateDetails() {
  const { locale, lang } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const { directorateId } = useParams();

  const {
    canReadDirectorate,
    canWriteDirectorate,
    canReadDepartment,
    canWriteDepartment,
  } = useMemo(
    () => ({
      canReadDirectorate: isAuthorized({
        permissions: ["applications.directorate.read_directorate"],
        permissionsMatrix,
      }),
      canWriteDirectorate: isAuthorized({
        permissions: ["applications.directorate.write_directorate"],
        permissionsMatrix,
      }),
      canReadDepartment: isAuthorized({
        permissions: ["applications.department.read_department"],
        permissionsMatrix,
      }),
      canWriteDepartment: isAuthorized({
        permissions: ["applications.department.write_department"],
        permissionsMatrix,
      }),
    }),
    [permissionsMatrix],
  );
  const [page, setPage] = useState(1);
  const createDeptDisclosure = useDisclosure();
  const editDirectorateDisclosure = useDisclosure();
  const { filters } = useFilters<{ is_active?: boolean; search?: string }>();

  const { data: directorateData, isPending: isDirectoratePending } =
    useGetDirectorateDetails({
      directorateId: directorateId as string,
    });

  const {
    data: departmentsData,
    isPending: isDeptsPending,
    isRefetching: isDeptsRefetching,
  } = useGetDepartments({
    directorateId: directorateId as string,
    page,
    limit: paginationLimit.departments,
    is_active: filters?.is_active,
    search: filters?.search,
  });

  const directorate = directorateData?.data;
  const departments = departmentsData?.data?.results ?? [];
  const departmentsCount = departmentsData?.data?.count ?? 0;
  const isEmpty =
    !isDeptsPending && !isDeptsRefetching && departments.length === 0;

  const directorateName = localize({
    key: "name",
    lang,
    object: directorate,
  });

  const { departments: departmentsLabel, createDepartment } =
    locale.user.organization;

  const { empty } = locale.common.global;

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

  if (!canReadDirectorate && !canReadDepartment) return <UnauthorizedAlert />;

  return (
    <div className="flex flex-col gap-4 p-5">
      {isDirectoratePending ? (
        <Skeleton className="min-h-24 rounded-lg" />
      ) : (
        <HeroCard>
          <section className="flex items-center gap-2 justify-between w-full">
            <h1 className="text-xl font-bold">{directorateName}</h1>

            {canWriteDirectorate && (
              <Button
                size="sm"
                startContent={<Pencil className="size-4" />}
                color="primary"
                variant="bordered"
                onPress={editDirectorateDisclosure.onOpen}
              >
                {locale.common.global.buttons?.edit}
              </Button>
            )}
          </section>

          {directorate?.is_active !== undefined && (
            <IsActiveChip isActive={directorate.is_active} />
          )}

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
            {canWriteDepartment && (
              <Button
                size="sm"
                startContent={<Plus />}
                color="primary"
                onPress={createDeptDisclosure.onOpen}
              >
                {createDepartment}
              </Button>
            )}
          </section>
        </HeroCard>
      )}

      <h2 className="text-lg font-semibold text-brand-steel">
        {departmentsLabel}
      </h2>

      <menu className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {(isDeptsPending || isDeptsRefetching) && (
          <>
            {Array.from({ length: paginationLimit.departments })?.map(
              (_, index) => (
                <Skeleton key={index} className="min-h-32 rounded-lg" />
              ),
            )}
          </>
        )}

        {isEmpty && (
          <div className="col-span-full flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-default-300 bg-default-50/50 py-16 px-6">
            <div className="flex size-16 items-center justify-center rounded-full bg-default-200">
              <Building2 className="size-8 text-default-500" />
            </div>
            <p className="text-center text-default-500">{empty?.departments}</p>
            {canWriteDepartment && (
              <Button
                size="sm"
                startContent={<Plus />}
                color="primary"
                onPress={createDeptDisclosure.onOpen}
              >
                {createDepartment}
              </Button>
            )}
          </div>
        )}

        {!isEmpty &&
          departments?.map((department: Department) => (
            <DepartmentCard
              key={department?.id}
              department={department}
              directorateId={directorateId as string}
              showEditButton={canWriteDepartment}
            />
          ))}
      </menu>

      <PaginationComponent
        totalRecords={departmentsCount}
        page={page}
        pageSize={paginationLimit.departments}
        setPage={setPage}
      />

      {canWriteDepartment && (
        <DepartmentFormModal
          isOpen={createDeptDisclosure.isOpen}
          onOpenChange={createDeptDisclosure.onOpenChange}
          onClose={createDeptDisclosure.onClose}
          directorateId={directorateId as string}
          action="create"
        />
      )}

      {directorate && canWriteDirectorate && (
        <DirectorateFormModal
          isOpen={editDirectorateDisclosure.isOpen}
          onOpenChange={editDirectorateDisclosure.onOpenChange}
          onClose={editDirectorateDisclosure.onClose}
          directorate={directorate}
          action="update"
        />
      )}
    </div>
  );
}
