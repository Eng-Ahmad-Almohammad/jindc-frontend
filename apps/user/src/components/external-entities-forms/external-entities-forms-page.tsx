"use client";

import {
  useGetDirectorates,
  useGetRoles,
  useSubmitExternalEntitiesForm,
} from "@/hooks";
import {
  ExternalEntitiesFormsSchema,
  externalEntitiesFormsSchema,
} from "@/schemas";
import { Button, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Uploader, useUploader } from "@js-empire/emperor-ui";
import { UserRoutes } from "@workspace/constants";
import { localize, useI18n } from "@workspace/i18n";
import { Directorate, Role } from "@workspace/types";
import {
  BreadcrumbsComponent,
  CustomSelect,
  CustomTextarea,
  HeroCard,
  cn,
} from "@workspace/ui";
import { UploadCloudIcon } from "lucide-react";
import React, { useEffect, useMemo } from "react";
import { useController, useForm } from "react-hook-form";

export function ExternalEntitiesFormsPage() {
  const { locale, lang } = useI18n();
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
  } = useForm<ExternalEntitiesFormsSchema>({
    resolver: zodResolver(externalEntitiesFormsSchema({ locale })),
    defaultValues: {
      notes: "",
      files: [],
      role_id: "",
      directorate_id: "",
    },
  });

  const { field: filesField } = useController({
    control,
    name: "files",
  });

  const uploaderProps = useUploader({
    labelId: "external-entities-excel-uploader",
    fileTypes: ["sheet"],
    isRequired: true,
    isMulti: true,
    maxCount: 10,
  });

  useEffect(() => {
    const files = uploaderProps.files?.map((f) => f.file).filter(Boolean) ?? [];
    filesField.onChange(files);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uploaderProps.files]);

  const { data: rolesResponse, isPending: isRolesPending } = useGetRoles();
  const { data: directoratesResponse, isPending: isDirectoratesPending } =
    useGetDirectorates({
      page: 1,
      limit: 200,
      is_active: true,
    });

  const roleOptions = useMemo(() => {
    const list = (rolesResponse?.data?.results ?? []) as Role[];
    return list
      .filter((role) => role?.name !== "admin")
      .map((role) => ({
        id: role.id ?? "",
        label: localize({ key: "name", lang, object: role }) ?? role.name ?? "",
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
    const response = await submitForm({
      notes: data.notes,
      files: data.files,
      role_id: data.role_id,
      directorate_id: data.directorate_id,
    });

    if (response?.success) {
      addToast({
        title: response.message ?? toastLocale.success,
        color: "success",
      });
      reset({
        notes: "",
        files: [],
        role_id: "",
        directorate_id: "",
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

  return (
    <div className="flex flex-col gap-6 p-6 md:p-10">
      <BreadcrumbsComponent crumbs={crumbs} />

      <HeroCard>
        <h1 className="text-xl font-bold text-brand-steel">{title}</h1>
      </HeroCard>

      <form
        className="mx-auto flex w-full max-w-2xl flex-col gap-6"
        onSubmit={handleSubmit(onSubmit)}
      >
        <CustomTextarea
          control={control}
          name="notes"
          label={form.notes}
          minRows={4}
          variant="bordered"
          labelPlacement="outside-top"
        />

        <div className="flex flex-col gap-2">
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
          name="role_id"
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
          name="directorate_id"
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
          isLoading={isSubmitting || isMutationPending}
        >
          {form.submit}
        </Button>
      </form>
    </div>
  );
}
