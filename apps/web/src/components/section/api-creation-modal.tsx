'use client';

import React, { useState, useMemo, useEffect } from 'react';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  ModalProps,
  Input,
  Checkbox,
  addToast
} from "@heroui/react";
import { useI18n } from '@workspace/i18n';
import { Copy } from 'lucide-react';
import { DatasetColumn } from '@workspace/types';
import { BackendEndpoints } from '@workspace/constants';
import { BASE_BACKEND_API } from '@/constants/urls';
import { apiPost, CustomResponse } from "@workspace/api";

export interface ApiCreationModalProps extends Omit<ModalProps, 'children' | 'onCopy'> {
  title?: string;
  tableName: string;
  tableId?: string | number;
  columns?: DatasetColumn[];
  
  onApiCopy?: (apiUrl: string) => void;
}

export function ApiCreationModal({
  title ,
  tableName,
  tableId,
  columns = [],
  onApiCopy,
  ...props
}: ApiCreationModalProps) {
  const { locale  , lang} = useI18n();
  const { copy , create } = locale.common.global.buttons;
  const { chooseLabel, selectedTable } = locale.web.section;
  const [selectedColumns, setSelectedColumns] = useState<Set<string>>(new Set());
  const [isApiGenerated, setIsApiGenerated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiUrlFromServer, setApiUrlFromServer] = useState<string>('');

  const displayItems = columns.length > 0 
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
    return '';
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
      setApiUrlFromServer('');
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
        selectedColumnIds.includes(col.name || '')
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
      console.log('API Response:', response);
      
      if (response?.success && response?.data) {
        // Try to extract API URL from different possible response structures
        const responseData = response.data as { apiUrl?: string; api_url?: string; url?: string; };
        const apiUrl = responseData?.apiUrl || responseData?.api_url || responseData?.url || responseData;
        
        // If apiUrl is a string, use it; otherwise try to get it from the data object
        const finalApiUrl = typeof apiUrl === 'string' ? apiUrl : null;
        
        if (finalApiUrl) {
          setApiUrlFromServer(finalApiUrl);
          setIsApiGenerated(true);
          addToast({
            title: response.message || locale.toasts.SUCCEEDED,
            color: "success",
          });
        } else {
          console.error('API URL not found in response:', responseData);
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
      console.error('Error creating API:', error);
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

  const handleCopy = () => {
    if (generatedApiUrl) {
      navigator.clipboard.writeText(generatedApiUrl);
      addToast({
        title: locale.toasts.COPIED_TO_CLIPBOARD,
        color: "success",
      });
      onApiCopy?.(generatedApiUrl);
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
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-blue-600">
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
                  <label className="text-sm font-medium">
                        {chooseLabel}
                  </label>
                  <div className="flex flex-col gap-2">
                    {displayItems.map((item) => {
                      const isSelected = columns.length > 0 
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
                  <label className="text-sm font-medium">
                      {title}
                  </label>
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
            <ModalFooter className="flex justify-end">
              {!isApiGenerated ? (
                <Button
                  color="primary"
                  variant="solid"
                  onPress={handleCreate}
                  isDisabled={!tableId || isLoading || selectedColumns.size === 0}
                  isLoading={isLoading}
                >
                  {create}
                </Button>
              ) : (
                <Button
                  color="primary"
                  variant="solid"
                  startContent={<Copy className="size-4" />}
                  onPress={handleCopy}
                  isDisabled={!generatedApiUrl}
                >
                  {copy}
                </Button>
              )}
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}

