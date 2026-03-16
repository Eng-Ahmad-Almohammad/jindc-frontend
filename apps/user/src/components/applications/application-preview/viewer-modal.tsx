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
};

export function ViewerModal({
  isOpen,
  onOpenChange,
  onClose,
  children,
  title,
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
      size="2xl"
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
