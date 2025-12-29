"use client";

import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { ConfirmationModalProps, cn } from "@workspace/ui";
import React from "react";

export function ConfirmationModal({
  className,
  classNames,
  title,
  content,
  confirmBtn,
  declineBtn,
  ...props
}: ConfirmationModalProps) {
  const { locale } = useI18n();

  const { confirm, cancel } = locale.common.global.buttons;

  return (
    <Modal
      className={cn(className, classNames?.base)}
      placement="center"
      size="xl"
      {...props}
    >
      <ModalContent className="w-full h-fit">
        <>
          <ModalHeader className="w-full">
            <h2>{title}</h2>
          </ModalHeader>

          <ModalBody className="w-full">{content}</ModalBody>

          <ModalFooter className="w-full flex items-center gap-2">
            <Button variant="solid" size="sm" color="primary" {...confirmBtn}>
              {confirmBtn?.text || confirm}
            </Button>

            <Button variant="ghost" size="sm" color="danger" {...declineBtn}>
              {declineBtn?.text || cancel}
            </Button>
          </ModalFooter>
        </>
      </ModalContent>
    </Modal>
  );
}
