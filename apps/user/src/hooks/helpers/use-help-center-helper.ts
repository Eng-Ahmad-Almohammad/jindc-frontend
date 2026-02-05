"use client";

import { FooterHelpCenterSchema, footerHelpCenterSchema } from "@/schemas";
import { addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUploader } from "@js-empire/emperor-ui";
import { useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@workspace/i18n";
import { HelpCenterCard } from "@workspace/types";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { useCreateHelpCenter, useUpdateHelpCenter } from "../mutations";

export function useHelpCenterHelper({
  isOpen,
  action,
  card,
  onClose,
}: {
  isOpen: boolean;
  action: "create" | "update";
  card?: HelpCenterCard;
  onClose: () => void;
}) {
  const { locale } = useI18n();
  const queryClient = useQueryClient();

  const { mutateAsync: createHelpCenter, isPending: isCreating } =
    useCreateHelpCenter();

  const { mutateAsync: updateHelpCenter, isPending: isUpdating } =
    useUpdateHelpCenter();

  const uploaderProps = useUploader({
    labelId: "help-center-media-file",
    fileTypes: ["pdf", "doc"],
    isRequired: false,
    isMulti: false,
    maxCount: 1,
  });

  const { control, handleSubmit, reset } = useForm<FooterHelpCenterSchema>({
    resolver: zodResolver(footerHelpCenterSchema({ locale })),
    defaultValues: {
      name_ar: "",
      name_en: "",
      description_ar: "",
      description_en: "",
    },
  });

  useEffect(() => {
    if (isOpen && action === "update" && card) {
      reset({
        name_ar: card.name_ar ?? "",
        name_en: card.name_en ?? "",
        description_ar: card.description_ar ?? "",
        description_en: card.description_en ?? "",
      });
    }
    if (isOpen && action === "create") {
      reset({
        name_ar: "",
        name_en: "",
        description_ar: "",
        description_en: "",
      });
    }
  }, [isOpen, action, card, reset]);

  useEffect(() => {
    if (!isOpen) {
      uploaderProps.setFiles([]);
    }
  }, [isOpen, uploaderProps]);

  const onCreate = async (data: FooterHelpCenterSchema) => {
    const mediaFile = uploaderProps?.files?.[0]?.file;

    const response = await createHelpCenter({
      data: {
        ...(mediaFile ? { media_file: mediaFile } : {}),
        ...data,
      },
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      reset();
      onClose();
      uploaderProps.setFiles([]);

      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetHelpCenter"],
        });
      }, 500);
    }
  };

  const onUpdate = async (data: FooterHelpCenterSchema) => {
    const mediaFile = uploaderProps?.files?.[0]?.file;

    const response = await updateHelpCenter({
      id: card?.id || "",
      data: {
        ...(mediaFile ? { media_file: mediaFile } : {}),
        ...data,
      },
    });

    if (response?.success) {
      onClose();

      uploaderProps.setFiles([]);

      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetHelpCenter"],
        });
      }, 500);
    }

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });
  };

  const handleDeleteMediaFile = async () => {
    const response = await updateHelpCenter({
      id: card?.id || "",
      data: {},
      processType: "delete",
    });

    addToast({
      title: response?.message,
      color: response?.success ? "success" : "danger",
    });

    if (response?.success) {
      onClose();

      uploaderProps?.handleClearFile();

      setTimeout(() => {
        queryClient.invalidateQueries({
          queryKey: ["GetHelpCenter"],
        });
      }, 500);
    }
  };

  const handleCancel = () => {
    reset();
    onClose();
  };

  return {
    handleCancel,
    handleSubmit,
    control,
    onCreate,
    onUpdate,
    handleDeleteMediaFile,
    uploaderProps,
    isCreating,
    isUpdating,
  };
}
