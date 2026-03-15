"use client";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalProps,
} from "@heroui/react";
import React from "react";

export function ViewerModal({
  isOpen,
  onOpenChange,
  children,
  title,
}: ModalProps & { children: React.ReactNode; title: string }) {
  return (
    <Modal
      isOpen={isOpen}
      placement="center"
      size="2xl"
      onOpenChange={onOpenChange}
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
