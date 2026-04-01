"use client";

import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalProps,
} from "@heroui/react";
import { useGetTableMetadata } from "@/hooks";
import { useI18n } from "@workspace/i18n";
import { MetadataForm } from "@workspace/ui";
import { downloadPDF } from "@workspace/utils";
import React, { RefObject, useMemo, useRef } from "react";
import { mapTableMetadataToFormValues } from "@/hooks/helpers";

export interface MetadataModalProps extends Omit<ModalProps, "children"> {
  tableName: string;
  folderId?: string;
  onFinish?: () => void;
}

export function MetadataModal({
  tableName,
  folderId,
  onFinish,
  ...props
}: MetadataModalProps) {
  const { locale } = useI18n();
  const { downloadPDFText, finishText, selectedTable } = locale.web.section;
  const pdfRef = useRef<HTMLDivElement>(null);
  const { MetadataTitle } = locale.web.section;
  const { data: tableMetadataResponse } = useGetTableMetadata({
    folderId,
    enabled: !!folderId,
  });
  const metadataValues = useMemo(
    () =>
      mapTableMetadataToFormValues({
        metadata: tableMetadataResponse?.data,
      }),
    [tableMetadataResponse?.data],
  );

  const handleDownloadMetadataPdf = async () => {
    await downloadPDF(pdfRef as RefObject<HTMLDivElement>, "metadata.pdf", {
      multiPage: true,
      backgroundColor: "#ffffff",
    });
  };

  const handleFinish = () => {
    if (onFinish) {
      onFinish();
    } else if (props.onOpenChange) {
      props.onOpenChange(false);
    }
  };

  return (
    <Modal size="5xl" placement="center" scrollBehavior="inside" {...props}>
      <ModalContent className="max-h-[90vh]">
        {() => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <h2 className="text-xl font-semibold">{MetadataTitle}</h2>
            </ModalHeader>
            <ModalBody className="gap-4 py-4">
              {/* Selected Table Section */}
              <div className="border border-gray-300 rounded-md p-4">
                <p className="text-sm font-medium mb-2">{selectedTable}:</p>
                <p className="text-base">{tableName}</p>
              </div>

              <div>
                <MetadataForm
                  initialValues={metadataValues}
                  isDisabled
                  showSaveButton={false}
                />
              </div>

              <div className="fixed -left-[10000px] top-0 w-[1200px] bg-white p-6">
                <div ref={pdfRef} className="space-y-4">
                  <div className="border border-gray-300 rounded-md p-4">
                    <p className="text-sm font-medium mb-2">{selectedTable}:</p>
                    <p className="text-base">{tableName}</p>
                  </div>
                  <MetadataForm
                    initialValues={metadataValues}
                    isDisabled={false}
                    showSaveButton={false}

                  />
                </div>
              </div>
            </ModalBody>
            <ModalFooter className="flex justify-between gap-2">
              <Button
                color="primary"
                variant="solid"
                onPress={handleDownloadMetadataPdf}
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
