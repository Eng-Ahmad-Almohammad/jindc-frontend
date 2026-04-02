"use client";

import { DepartmentContent } from "@/components";
import { useGetPublicApplicationDepartments } from "@/hooks";
import { ApplicationNotesSchema } from "@/schemas";
import type { Department } from "@workspace/types";
import React, { useMemo } from "react";
import type { Control } from "react-hook-form";

export function DepartmentSection({
  canSubmitDepartment,
  formControl,
  lang,
  isDepartmentsPending,
  departmentsResponse,
}: {
  canSubmitDepartment?: boolean;
  formControl?: Control<ApplicationNotesSchema>;
  lang: "ar" | "en";
  isDepartmentsPending: boolean;
  departmentsResponse: Awaited<
    ReturnType<typeof useGetPublicApplicationDepartments>
  >["data"];
}) {
  const departmentArray: Department[] = useMemo(() => {
    if (!canSubmitDepartment || !formControl || !departmentsResponse) return [];
    const payload = departmentsResponse.data;
    if (Array.isArray(payload)) return payload as Department[];
    if (payload && typeof payload === "object" && "data" in payload) {
      const data = (payload as { data?: unknown }).data;
      if (Array.isArray(data)) return data as Department[];
    }
    return [];
  }, [canSubmitDepartment, departmentsResponse, formControl]);

  if (!canSubmitDepartment || !formControl) return null;

  return (
    <DepartmentContent
      canSubmitDepartment
      isDepartmentsPending={isDepartmentsPending}
      departments={departmentArray}
      lang={lang}
      control={formControl}
      name="department_id"
    />
  );
}
