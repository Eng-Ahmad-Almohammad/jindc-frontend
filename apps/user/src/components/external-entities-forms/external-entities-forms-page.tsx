"use client";

import { isAuthorized } from "@/auth";
import {
  useGetDirectorates,
  useGetLiaisonRoles,
  useSubmitExternalEntitiesForm,
} from "@/hooks";
import {
  ExternalEntitiesFormsSchema,
  externalEntitiesFormsSchema,
} from "@/schemas";
import { useAuthStore } from "@/stores";
import { Button, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Uploader, useUploader } from "@js-empire/emperor-ui";
import { UserRoutes } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { Directorate } from "@workspace/types";
import {
  BreadcrumbsComponent,
  CustomSelect,
  CustomTextarea,
  HeroCard,
  UnauthorizedAlert,
  cn,
} from "@workspace/ui";
import { UploadCloudIcon } from "lucide-react";
import React, { useMemo } from "react";
import { useForm } from "react-hook-form";

export function ExternalEntitiesFormsPage() {
  const { locale, lang } = useI18n();
  const { permissionsMatrix } = useAuthStore();

  const canReadExternalEntityExcelApplication = useMemo(
    () =>
      isAuthorized({
        permissions: [
          "applications.external_entity_excel.write_externalentityexcelapplication",
        ],
        permissionsMatrix,
      }),
    [permissionsMatrix],
  );

  const {
    title,
    breadcrumbs,
    form,
    toast: toastLocale,
  } = locale.user.externalEntitiesForms;

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    resolver: zodResolver(externalEntitiesFormsSchema({ locale })),
    defaultValues: {
      note: "",
      template_files: [],
      liaison_officer_role: "",
      directorate: "",
    },
  });

  const uploaderProps = useUploader({
    labelId: "external-entities-excel-uploader",
    fileTypes: ["sheet"],
    isRequired: true,
    isMulti: true,
    maxCount: 20,
  });

  const { data: rolesResponse, isPending: isRolesPending } = useGetLiaisonRoles(
    {
      enabled: canReadExternalEntityExcelApplication,
    },
  );

  const { data: directoratesResponse, isPending: isDirectoratesPending } =
    useGetDirectorates({
      page: 1,
      limit: 200,
      is_active: true,
      enabled: canReadExternalEntityExcelApplication,
    });

  const roleOptions = useMemo(() => {
    const list = rolesResponse?.data?.results ?? [];

    return list
      .filter(
        (liaisonRole) => liaisonRole?.liaison_officer_role?.name !== "admin",
      )
      .map((liaisonRole) => ({
        id: liaisonRole.id ?? "",
        label:
          localize({
            key: "name",
            lang,
            object: liaisonRole.liaison_officer_role,
          }) ?? "",
      }))
      .filter((o) => o.id !== "");
  }, [rolesResponse?.data?.results, lang]);

  const directorateOptions = useMemo(() => {
    const list = (directoratesResponse?.data?.results ?? []) as Directorate[];
    return list
      ?.map((d) => ({
        id: d.id ?? "",
        label:
          localize({
            key: "name",
            lang,
            object: { name_ar: d.name_ar, name_en: d.name_en },
          }) ?? "",
      }))
      .filter((o) => o.id !== "");
  }, [directoratesResponse?.data?.results, lang]);

  const crumbs = useMemo(
    () => [
      { route: UserRoutes.HOME_PAGE, title: breadcrumbs.home },
      {
        route: UserRoutes.EXTERNAL_ENTITIES_FORMS_PAGE,
        title: breadcrumbs.current,
      },
    ],
    [breadcrumbs],
  );

  const { mutateAsync: submitForm, isPending: isMutationPending } =
    useSubmitExternalEntitiesForm();

  const onSubmit = async (data: ExternalEntitiesFormsSchema) => {
    const templateFiles =
      (uploaderProps?.files?.map((f) => f.file).filter(Boolean) as File[]) ??
      [];

    if (templateFiles.length === 0) {
      addToast({
        title: locale.user.externalEntitiesForms.errorMessages.filesRequired,
        color: "danger",
      });
      return;
    }

    const response = await submitForm({
      ...data,
      template_files: templateFiles,
    });

    if (response?.success) {
      addToast({
        title: response.message ?? toastLocale.success,
        color: "success",
      });
      reset({
        note: "",
        template_files: [],
        liaison_officer_role: "",
        directorate: "",
      });
      uploaderProps.setFiles([]);
    } else {
      addToast({
        title: response?.message ?? toastLocale.error,
        color: "danger",
      });
    }
  };

  const isLoadingOptions = isRolesPending || isDirectoratesPending;

  if (!canReadExternalEntityExcelApplication) {
    return <UnauthorizedAlert />;
  }

  return (
    <div className="flex flex-col gap-6 p-6 md:p-10">
      <BreadcrumbsComponent crumbs={crumbs} />

      <HeroCard>
        <h1 className="text-xl font-bold text-brand-steel">{title}</h1>
      </HeroCard>

      <form
        className="grid md:grid-cols-2 w-full gap-6"
        onSubmit={handleSubmit(onSubmit)}
      >
        <CustomTextarea
          control={control}
          name="note"
          label={form.notes}
          minRows={4}
          variant="bordered"
          labelPlacement="outside-top"
          className="col-span-full"
        />

        <div className="flex flex-col gap-2 col-span-full">
          <p className="text-sm font-bold">{form.excelFiles}</p>

          <Uploader
            {...uploaderProps}
            hideErrorMessage
            labelContent={
              <div
                className={cn(
                  "flex flex-col items-center gap-2 rounded-md p-5 transition-all duration-300",
                  "border-2 border-dashed border-gray-400 text-primary",
                  "hover:border-primary hover:bg-primary/10",
                )}
              >
                <UploadCloudIcon className="size-8" />
                <p className="text-xs text-default-500">{form.excelOnlyHint}</p>
              </div>
            }
          />
        </div>

        <CustomSelect
          control={control}
          name="liaison_officer_role"
          label={form.role}
          placeholder={form.selectRole}
          variant="bordered"
          labelPlacement="outside-top"
          isDisabled={isLoadingOptions || isSubmitting || isMutationPending}
          isLoading={isRolesPending}
          options={roleOptions}
        />

        <CustomSelect
          control={control}
          name="directorate"
          label={form.directorate}
          placeholder={form.selectDirectorate}
          variant="bordered"
          labelPlacement="outside-top"
          isDisabled={isLoadingOptions || isSubmitting || isMutationPending}
          isLoading={isDirectoratesPending}
          options={directorateOptions}
        />

        <Button
          type="submit"
          color="primary"
          className="col-span-full ms-auto px-10"
          isLoading={isSubmitting || isMutationPending}
        >
          {form.submit}
        </Button>
      </form>
    </div>
  );
}
