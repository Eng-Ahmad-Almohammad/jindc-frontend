"use client";

import { isAuthorized } from "@/auth";
import { DepartmentFormModal } from "@/components/organization/department-form-modal";
import { IsActiveChip } from "@/components/organization/is-active-chip";
import { useGetDepartmentDetails } from "@/hooks";
import { useAuthStore } from "@/stores";
import { Button } from "@heroui/react";
import { useDisclosure } from "@heroui/react";
import { Skeleton } from "@heroui/react";
import { localize, useI18n } from "@workspace/i18n";
import { HeroCard, UnauthorizedAlert } from "@workspace/ui";
import { Pencil } from "lucide-react";
import { useParams } from "next/navigation";
import React, { useMemo } from "react";

export function DepartmentDetails() {
  const { locale, lang } = useI18n();
  const { permissionsMatrix } = useAuthStore();
  const { directorateId, departmentId } = useParams();
  const editDisclosure = useDisclosure();

  const { canReadDepartment, canWriteDepartment } = useMemo(
    () => ({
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

  const { data, isPending } = useGetDepartmentDetails({
    departmentId: departmentId as string,
  });

  const department = data?.data;
  const departmentName = localize({
    key: "name",
    lang,
    object: department,
  });

  if (!canReadDepartment && !canWriteDepartment) return <UnauthorizedAlert />;

  return (
    <div className="flex flex-col gap-4 p-5">
      {isPending ? (
        <Skeleton className="min-h-24 rounded-lg" />
      ) : (
        <HeroCard>
          <section className="flex items-center gap-2 justify-between w-full">
            <h1 className="text-xl font-bold">{departmentName}</h1>

            {canWriteDepartment && (
              <Button
                size="sm"
                startContent={<Pencil className="size-4" />}
                color="primary"
                variant="bordered"
                onPress={editDisclosure.onOpen}
              >
                {locale.common.global.buttons?.edit}
              </Button>
            )}
          </section>

          {department?.is_active !== undefined && (
            <IsActiveChip isActive={department.is_active} />
          )}
        </HeroCard>
      )}

      {department && canWriteDepartment && (
        <DepartmentFormModal
          isOpen={editDisclosure.isOpen}
          onOpenChange={editDisclosure.onOpenChange}
          onClose={editDisclosure.onClose}
          department={department}
          directorateId={directorateId as string}
          action="update"
        />
      )}
    </div>
  );
}
