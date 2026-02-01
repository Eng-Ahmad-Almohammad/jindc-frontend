"use client";

import { useUpdateRightToAccessInformation } from "@/hooks";
import {
  FooterRightToAccessInformationSchema,
  footerRightToAccessInformationSchema,
} from "@/schemas";
import { Button, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { CustomInput } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

type RightToAccessInformationFormProps = {
  id?: string;
  url?: string;
  saveLabel: string;
};

export function RightToAccessInformationForm({
  id,
  url,
  saveLabel,
}: RightToAccessInformationFormProps) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();

  const { control, handleSubmit } =
    useForm<FooterRightToAccessInformationSchema>({
      resolver: zodResolver(footerRightToAccessInformationSchema({ locale })),
      defaultValues: {
        url,
      },
    });

  const { mutateAsync, isPending } = useUpdateRightToAccessInformation();

  const onSubmit = async (values: FooterRightToAccessInformationSchema) => {
    const response = await mutateAsync({
      data: {
        id,
        url: values.url,
      },
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetRightToAccessInformation"],
        });
      }, 500);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      <CustomInput name="url" control={control} dir="ltr" />

      <Button
        type="submit"
        color="primary"
        className="w-fit ms-auto mt-5"
        isLoading={isPending}
        isDisabled={isPending}
      >
        {saveLabel}
      </Button>
    </form>
  );
}
