"use client";

import { useRequestTransferToResearcher } from "@/hooks";
import {
  TransferToResearcherSchema,
  transferToResearcherSchema,
} from "@/schemas";
import { useTransferToResearcherDraftStore } from "@/stores";
import { addToast } from "@heroui/react";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Uploader, useUploader } from "@js-empire/emperor-ui";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { CustomCheckbox, CustomTextarea, cn } from "@workspace/ui";
import { UploadCloudIcon } from "lucide-react";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

type TransferToResearcherFormProps = {
  previous?: string;
  cancel?: string;
  onPrevious?: () => void;
  onCancel?: () => void;
};

export function TransferToResearcherForm({
  previous,
  cancel,
  onPrevious,
  onCancel,
}: TransferToResearcherFormProps) {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { form, toast } = locale.web.applications.transferToResearcher;

  const { draft, setDraft, clearDraft, isHydrated } =
    useTransferToResearcherDraftStore();

  const { control, watch, reset, getValues } =
    useForm<TransferToResearcherSchema>({
      mode: "all",
      resolver: zodResolver(
        transferToResearcherSchema({
          errorMessages: form.errorMessages,
        }),
      ),
      defaultValues: {
        reason: draft.reason ?? "",
        terms_accepted: draft.terms_accepted ?? false,
      },
    });

  const formValues = watch();

  useEffect(() => {
    if (isHydrated && Object.keys(draft).length > 0) {
      reset({
        reason: draft.reason ?? "",
        terms_accepted: draft.terms_accepted ?? false,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      setDraft({
        reason: formValues.reason,
        terms_accepted: formValues.terms_accepted,
      });
    }
  }, [formValues.reason, formValues.terms_accepted, isHydrated, setDraft]);

  const uploaderProps = useUploader({
    labelId: "transfer-attachment",
    fileTypes: ["pdf"],
    isRequired: true,
    isMulti: false,
    maxCount: 1,
    labelContent: (
      <div
        className={cn(
          "flex flex-col items-center gap-2 p-5 rounded-md transition-all duration-300",
          "border-2 border-dashed border-gray-400 text-primary",
          "hover:border-primary hover:bg-primary/10",
        )}
      >
        <UploadCloudIcon className="size-8" />
        <p className="text-sm font-medium">{form.attachment}</p>
        <p className="text-xs text-default-500">{form.attachmentPdfOnly}</p>
        <p className="text-xs text-red-500 font-bold">{form.attachmentNote}</p>
      </div>
    ),
  });

  const { mutateAsync: submitRequest, isPending } =
    useRequestTransferToResearcher();

  const onSubmit = async () => {
    const data = getValues();
    const attachmentFile = uploaderProps.files?.[0]?.file;

    if (!attachmentFile) {
      addToast({
        title: form.errorMessages.attachmentRequired,
        color: "danger",
      });
      return;
    }

    const response = await submitRequest({
      data,
      proof_document: attachmentFile,
    });

    if (response?.success) {
      clearDraft();
      addToast({ title: toast.success, color: "success" });
      push({ href: WebRoutes.PROFILE_MY_APPLICATIONS_PAGE });
    } else {
      addToast({
        title: response?.message || toast.error,
        color: "danger",
      });
    }
  };

  const handleCancel = () => {
    clearDraft();
    uploaderProps.handleClearFile();
    onCancel?.();
  };

  const showStepButtons = previous && cancel && onPrevious && onCancel;

  return (
    <form className="flex flex-col gap-6">
      <CustomTextarea
        control={control}
        name="reason"
        label={form.reason}
        placeholder={form.reasonPlaceholder}
        minRows={4}
        isRequired
      />

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">
          {form.attachment} <span className="text-danger">*</span>
        </label>
        <Uploader
          {...uploaderProps}
          classNames={{
            listingItem: "border-2 border-dashed border-gray-400",
          }}
          
        />
      </div>

      <CustomCheckbox control={control} name="terms_accepted">
        {form.confirmation}
      </CustomCheckbox>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {showStepButtons && (
            <>
              <Button type="button" variant="bordered" onPress={onPrevious}>
                {previous}
              </Button>
              <Button
                type="button"
                variant="bordered"
                color="danger"
                onPress={handleCancel}
              >
                {cancel}
              </Button>
            </>
          )}
        </div>

        <Button
          type="button"
          onPress={onSubmit}
          color="primary"
          isLoading={isPending}
          isDisabled={isPending}
        >
          {form.submit}
        </Button>
      </div>
    </form>
  );
}
