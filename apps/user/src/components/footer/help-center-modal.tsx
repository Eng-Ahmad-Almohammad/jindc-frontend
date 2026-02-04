"use client";

import { getHelpCenterMediaFileDownloadUrl } from "@/constants";
import { useHelpCenterHelper } from "@/hooks";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import { Uploader } from "@js-empire/emperor-ui";
import { useI18n } from "@workspace/i18n";
import { HelpCenterCard } from "@workspace/types";
import { MultilingualInput, cn } from "@workspace/ui";
import { Download, UploadCloudIcon } from "lucide-react";
import React from "react";

type HelpCenterModalProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onClose: () => void;
  card?: HelpCenterCard;
  action: "create" | "update";
};

export function HelpCenterModal({
  isOpen,
  onOpenChange,
  onClose,
  card,
  action,
}: HelpCenterModalProps) {
  const { locale } = useI18n();

  const {
    handleCancel,
    handleSubmit,
    control,
    onCreate,
    onUpdate,
    handleDeleteMediaFile,
    uploaderProps,
    isCreating,
    isUpdating,
  } = useHelpCenterHelper({
    isOpen,
    action,
    card,
    onClose,
  });

  const { buttons } = locale.common.global;

  const {
    addHelpCenter,
    editHelpCenter,
    helpCenterName,
    helpCenterDescription,
  } = locale.user.footer;

  const { uploadPdfFile, downloadMediaFile, deleteMediaFile } =
    locale.user.footer;

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      placement="center"
      size="3xl"
      isDismissable={false}
      hideCloseButton
    >
      <ModalContent
        className="w-full h-fit"
        onSubmit={handleSubmit(action === "create" ? onCreate : onUpdate)}
        as="form"
      >
        <ModalHeader className="w-full">
          <h2>{action === "create" ? addHelpCenter : editHelpCenter}</h2>
        </ModalHeader>

        <ModalBody className="w-full max-h-[60vh] overflow-y-scroll flex flex-col gap-3">
          <MultilingualInput
            control={control}
            nameAr="name_ar"
            nameEn="name_en"
            label={helpCenterName}
            variant="bordered"
            inputType="input"
            isRequiredAr
            isRequiredEn
            isDisabled={action === "create" ? isCreating : isUpdating}
            defaultExpandedKeys={["lang"]}
          />

          <MultilingualInput
            control={control}
            nameAr="description_ar"
            nameEn="description_en"
            label={helpCenterDescription}
            variant="bordered"
            inputType="textarea"
            isRequiredAr
            isRequiredEn
            defaultExpandedKeys={["lang"]}
            textareaProps={{
              minRows: 10,
              maxRows: 10,
              minLength: 2,
              maxLength: 5000,
            }}
          />

          <Uploader
            {...uploaderProps}
            hideErrorMessage
            classNames={{
              listingItem: "border-2 border-dashed border-gray-400",
            }}
            labelContent={
              <div
                className={cn(
                  "flex flex-col items-center gap-2 p-5 rounded-md transition-all duration-300",
                  "border-2 border-dashed border-gray-400 text-primary",
                  "hover:border-primary hover:bg-primary/10",
                )}
              >
                <UploadCloudIcon className="size-8" />
                <p className="text-sm font-medium">{uploadPdfFile.title}</p>
                <p className="text-xs text-gray-500">{uploadPdfFile.caption}</p>
              </div>
            }
          />

          {action === "update" && card?.media_file && (
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                as="a"
                href={getHelpCenterMediaFileDownloadUrl(card.media_file)}
                target="_blank"
                rel="noopener noreferrer"
                startContent={<Download className="size-4" />}
              >
                {downloadMediaFile}
              </Button>

              <Button
                type="button"
                variant="ghost"
                color="danger"
                onPress={handleDeleteMediaFile}
              >
                {deleteMediaFile}
              </Button>
            </div>
          )}
        </ModalBody>

        <ModalFooter className="w-full flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            color="default"
            onPress={handleCancel}
            isDisabled={action === "create" ? isCreating : isUpdating}
          >
            {buttons?.cancel}
          </Button>

          <Button
            type="submit"
            color="primary"
            isLoading={action === "create" ? isCreating : isUpdating}
          >
            {buttons?.save}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
