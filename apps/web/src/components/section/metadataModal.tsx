'use client';

import React from 'react';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  ModalProps,
} from "@heroui/react";
import { useI18n } from '@workspace/i18n';

export interface MetadataModalProps extends Omit<ModalProps, 'children'> {
  title?: string;
  tableName: string;
  description: string;
  onDownloadPDF?: () => void;
  onFinish?: () => void;
}

export function MetadataModal({
  title = "عرض البيانات وصفية",
  tableName,
  description,
  onDownloadPDF,
  onFinish,
  ...props
}: MetadataModalProps) {
  const { locale } = useI18n();
  const { downloadPDFText, finishText } = locale.web.section;

  const handleDownloadPDF = () => {
    if (onDownloadPDF) {
      onDownloadPDF();
    }
  };

 

  const handleFinish = () => {
    if (onFinish) {
      onFinish();
    } else if (props.onOpenChange) {
      props.onOpenChange(false);
    }
  };

  return (
    <Modal
      size="2xl"
      placement="center"
      scrollBehavior="inside"
      {...props}
    >
      <ModalContent className="max-h-[90vh]">
        {() => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <h2 className="text-xl font-semibold">{title}</h2>
            </ModalHeader>
            <ModalBody className="gap-4 py-4">
              {/* Selected Table Section */}
              <div className="border border-gray-300 rounded-md p-4">
                <p className="text-sm font-medium mb-2">الجدول المحدد:</p>
                <p className="text-base">{tableName}</p>
              </div>

              {/* Descriptive Data Section */}
              <div className="flex gap-3">
                {/* Blue vertical bar */}
                <div className="w-1 bg-blue-600 rounded-full flex-shrink-0" />
                
                {/* Description content */}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-3">البيانات الوصفية</h3>
                  <div className="text-sm leading-relaxed whitespace-pre-line">
                    {description}
                  </div>
                </div>
              </div>
            </ModalBody>
            <ModalFooter className="flex justify-between gap-2">
              <Button
                color="primary"
                variant="solid"
                onPress={handleDownloadPDF}
                className="flex-1"
              >
                {downloadPDFText}
              </Button>
              <Button
                color="danger"
                variant="solid"
                onPress={handleFinish}
                className="flex-1"
              >
                {finishText}
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}