"use client";

import { BASE_BACKEND_API } from "@/constants/urls";
import {
  Button,
  Checkbox,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalProps,
  addToast,
} from "@heroui/react";
import { CustomResponse, apiPost } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { DatasetColumn } from "@workspace/types";
import { Copy } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";

export interface ApiCreationModalProps extends Omit<
  ModalProps,
  "children" | "onCopy"
> {
  title?: string;
  tableName: string;
  tableId?: string | number;
  columns?: DatasetColumn[];

  onApiCopy?: (apiUrl: string) => void;
}

export function ApiCreationModal({
  title,
  tableName,
  tableId,
  columns = [],
  onApiCopy,
  ...props
}: ApiCreationModalProps) {
  const { locale, lang } = useI18n();
  const { copy, create } = locale.common.global.buttons;
  const { chooseLabel, selectedTable } = locale.web.section;
  const [selectedColumns, setSelectedColumns] = useState<Set<string>>(
    new Set(),
  );
  const [isApiGenerated, setIsApiGenerated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiUrlFromServer, setApiUrlFromServer] = useState<string>("");

  const displayItems =
    columns.length > 0
      ? columns.map((col, index) => ({
          id: col.name || `col-${index}`,
          label: col.label || col.name,
          value: col.name,
          paramName: col.name,
        }))
      : [];

  const generatedApiUrl = useMemo(() => {
    if (apiUrlFromServer) {
      return apiUrlFromServer;
    }
    return "";
  }, [apiUrlFromServer]);

  const handleCriteriaChange = (itemId: string, isSelected: boolean) => {
    if (columns.length > 0) {
      setSelectedColumns((prev) => {
        const newSet = new Set(prev);
        if (isSelected) {
          newSet.add(itemId);
        } else {
          newSet.delete(itemId);
        }
        return newSet;
      });
    }
  };

  // Reset state when modal closes
  useEffect(() => {
    if (!props.isOpen) {
      setIsApiGenerated(false);
      setSelectedColumns(new Set());
      setApiUrlFromServer("");
      setIsLoading(false);
    }
  }, [props.isOpen]);

  const handleCreateButton = async () => {
    if (!tableId || !columns.length) return;

    setIsLoading(true);

    try {
      // Get selected columns based on selectedColumns state
      const selectedColumnIds = Array.from(selectedColumns);
      const selectedColumnsData = columns.filter((col) =>
        selectedColumnIds.includes(col.name || ""),
      );

      const response = await apiPost<
        CustomResponse<{ apiUrl: string }>,
        { dataset_id: string | number; columns: DatasetColumn[] }
      >({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.CREATE_FOLDER_API,
        lang,
        body: {
          dataset_id: tableId,
          columns: selectedColumnsData,
        },
      });

      if (response?.success && response?.data) {
        // Try to extract API URL from different possible response structures
        const responseData = response.data as {
          apiUrl?: string;
          api_url?: string;
          url?: string;
        };
        const apiUrl =
          responseData?.apiUrl ||
          responseData?.api_url ||
          responseData?.url ||
          responseData;

        // If apiUrl is a string, use it; otherwise try to get it from the data object
        const finalApiUrl = typeof apiUrl === "string" ? apiUrl : null;

        if (finalApiUrl) {
          setApiUrlFromServer(
            process.env.NEXT_PUBLIC_BASE_BACKEND_API + finalApiUrl,
          );
          setIsApiGenerated(true);
          addToast({
            title: response.message || locale.toasts.SUCCEEDED,
            color: "success",
          });
        } else {
          console.error("API URL not found in response:", responseData);
          addToast({
            title: response?.message || locale.toasts.ERROR_OCCURRED,
            color: "danger",
          });
        }
      } else {
        addToast({
          title: response?.message || locale.toasts.ERROR_OCCURRED,
          color: "danger",
        });
      }
    } catch (error) {
      console.error("Error creating API:", error);
      addToast({
        title: locale.toasts.ERROR_OCCURRED,
        color: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = () => {
    handleCreateButton();
  };

  const handleCopy = async () => {
    if (!generatedApiUrl) return;

    try {
      // Check if Clipboard API is available (requires secure context - HTTPS)
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(generatedApiUrl);
        addToast({
          title: locale.toasts.COPIED_TO_CLIPBOARD,
          color: "success",
        });
        onApiCopy?.(generatedApiUrl);
      } else {
        // Fallback for browsers/environments without Clipboard API
        // Use the older execCommand method as fallback
        const textArea = document.createElement("textarea");
        textArea.value = generatedApiUrl;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
          const successful = document.execCommand("copy");
          if (successful) {
            addToast({
              title: locale.toasts.COPIED_TO_CLIPBOARD,
              color: "success",
            });
            onApiCopy?.(generatedApiUrl);
          } else {
            throw new Error("Copy command failed");
          }
        } catch (err) {
          console.error("Fallback copy failed:", err);
          addToast({
            title: "Failed to copy to clipboard",
            color: "danger",
          });
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (error) {
      console.error("Error copying to clipboard:", error);
      addToast({
        title: "Failed to copy to clipboard",
        color: "danger",
      });
    }
  };

  return (
    <Modal
      size="2xl"
      isDismissable={false}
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
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-green-1">
                  {selectedTable}
                </label>
                <Input
                  value={tableName}
                  isReadOnly
                  variant="bordered"
                  radius="lg"
                  classNames={{
                    input: "text-base",
                  }}
                />
              </div>

              {/* Criteria Selection Section */}
              {displayItems.length > 0 && (
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-medium">{chooseLabel}</label>
                  <div className="flex flex-col gap-2">
                    {displayItems.map((item) => {
                      const isSelected =
                        columns.length > 0
                          ? selectedColumns.has(item.id)
                          : false;

                      return (
                        <Checkbox
                          key={item.id}
                          isSelected={isSelected}
                          isDisabled={isApiGenerated}
                          onValueChange={(isSelected) =>
                            handleCriteriaChange(item.id, isSelected)
                          }
                          classNames={{
                            base: "w-full",
                            label: "text-sm",
                          }}
                        >
                          {item.label}
                        </Checkbox>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Generated API Call Section */}
              {isApiGenerated && (
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">{title}</label>
                  <Input
                    value={generatedApiUrl}
                    isReadOnly
                    variant="bordered"
                    radius="lg"
                    classNames={{
                      input: "text-sm font-mono",
                    }}
                  />
                </div>
              )}
            </ModalBody>
            <ModalFooter className="flex justify-end gap-2">
              {!isApiGenerated && (
                <Button
                  color="primary"
                  variant="solid"
                  onPress={handleCreate}
                  isDisabled={
                    !tableId || isLoading || selectedColumns.size === 0
                  }
                  isLoading={isLoading}
                >
                  {create}
                </Button>
              )}
              <Button
                color="primary"
                variant={isApiGenerated ? "solid" : "bordered"}
                startContent={<Copy className="size-4" />}
                onPress={handleCopy}
                isDisabled={!generatedApiUrl}
              >
                {copy}
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
