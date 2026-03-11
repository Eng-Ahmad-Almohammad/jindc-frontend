"use client";

import { useRequestTransferToResearcher } from "@/hooks";
import {
  TransferToResearcherSchema,
  transferToResearcherSchema,
} from "@/schemas";
import { addToast } from "@heroui/react";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Uploader, useUploader } from "@js-empire/emperor-ui";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { CustomCheckbox, CustomTextarea, cn } from "@workspace/ui";
import { UploadCloudIcon } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";

export function TransferToResearcherForm() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { form, toast } = locale.web.applications.transferToResearcher;

  const { control, handleSubmit } = useForm<TransferToResearcherSchema>({
    mode: "all",
    resolver: zodResolver(
      transferToResearcherSchema({
        errorMessages: form.errorMessages,
      }),
    ),
    defaultValues: {
      reason: "",
      terms_accepted: false,
    },
  });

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
      </div>
    ),
  });

  const { mutateAsync: submitRequest, isPending } =
    useRequestTransferToResearcher();

  const onSubmit = async (data: TransferToResearcherSchema) => {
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
      addToast({ title: toast.success, color: "success" });
      push({ href: WebRoutes.MY_APPLICATIONS_PAGE });
    } else {
      addToast({
        title: response?.message || toast.error,
        color: "danger",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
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

      <Button
        type="submit"
        color="primary"
        className="w-fit ms-auto"
        isLoading={isPending}
        isDisabled={isPending}
      >
        {form.submit}
      </Button>
    </form>
  );
}
