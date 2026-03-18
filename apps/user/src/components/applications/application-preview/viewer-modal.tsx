"use client";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalProps,
} from "@heroui/react";
import React, { useCallback } from "react";

type ViewerModalProps = ModalProps & {
  children: React.ReactNode;
  title: string;
  /** Called when the modal should close (e.g. X button or overlay click). */
  onClose?: () => void;
  /** Use larger size for heavy content like dashboards. */
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "full";
};

export function ViewerModal({
  isOpen,
  onOpenChange,
  onClose,
  children,
  title,
  size = "2xl",
}: ViewerModalProps) {
  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (!open) {
        onClose?.();
      }
      onOpenChange?.(open);
    },
    [onClose, onOpenChange],
  );

  return (
    <Modal
      isOpen={isOpen}
      placement="center"
      size={size}
      scrollBehavior="inside"
      onOpenChange={handleOpenChange}
    >
      <ModalContent>
        <ModalHeader>
          <h2>{title}</h2>
        </ModalHeader>
        <ModalBody>{children}</ModalBody>
      </ModalContent>
    </Modal>
  );
}
