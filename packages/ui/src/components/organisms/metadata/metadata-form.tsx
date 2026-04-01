"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import React, { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import {
  BasicInfoSection,
  EntitiesAndSourcesSection,
  RelatedConceptsTermsSection,
  TechnicalAndMethodologicalSection,
} from "@workspace/ui";
import { folderMetadataFormSchema } from "@workspace/schemas";
import { emptyMetadataFormValues } from "./metadata-form-default-values";
import { MetadataFormSkeleton } from "./metadata-form-skeleton";
import type {
  FolderMetadataFormLocale,
  MetadataFormInput,
  MetadataFormValues,
} from "@workspace/types";

export function MetadataForm({
  initialValues,
  isDisabled = false,
  isLoading = false,
  isSubmitting = false,
  showSaveButton = true,
  onSubmit,
}: {
  initialValues?: MetadataFormInput;
  isDisabled?: boolean;
  isLoading?: boolean;
  isSubmitting?: boolean;
  showSaveButton?: boolean;
  onSubmit?: (data: MetadataFormValues) => void | Promise<void>;
}) {
  const { locale } = useI18n();
  const folderMetadataForm = (
    locale.user.datasets as {
      folderMetadataForm?: FolderMetadataFormLocale;
    }
  ).folderMetadataForm;
  const { buttons } = locale.common.global;

  const schema = useMemo(
    () => folderMetadataFormSchema({ locale }),
    [locale],
  );

  const { control, handleSubmit, reset } = useForm<
    MetadataFormInput,
    unknown,
    MetadataFormValues
  >({
    resolver: zodResolver(schema) as never,
    defaultValues: emptyMetadataFormValues,
  });

  useEffect(() => {
    reset(initialValues || emptyMetadataFormValues);
  }, [initialValues, reset]);

  if (isLoading) {
    return <MetadataFormSkeleton showSaveButton={showSaveButton && !isDisabled} />;
  }

  return (
    <div>
      <form
        onSubmit={onSubmit ? handleSubmit(onSubmit) : (e) => e.preventDefault()}
        className="flex flex-col gap-6 p-5 bg-white rounded-2xl shadow-sm dark:bg-gray-8"
      >
        <BasicInfoSection
          control={control}
          folderMetadataForm={folderMetadataForm}
          isDisabled={isDisabled}
        />
        <EntitiesAndSourcesSection
          control={control}
          folderMetadataForm={folderMetadataForm}
          isDisabled={isDisabled}
        />
        <TechnicalAndMethodologicalSection
          control={control}
          folderMetadataForm={folderMetadataForm}
          isDisabled={isDisabled}
        />
        <RelatedConceptsTermsSection
          control={control}
          folderMetadataForm={folderMetadataForm}
          isDisabled={isDisabled}
        />

        {!isDisabled && showSaveButton && (
          <div className="flex justify-end">
            <Button
              type="submit"
              color="primary"
              className="min-w-32"
              isLoading={isSubmitting}
              isDisabled={isSubmitting}
            >
              {buttons?.save ?? "Save"}
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}