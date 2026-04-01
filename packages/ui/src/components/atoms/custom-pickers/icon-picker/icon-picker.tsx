"use client";

import {
  Button,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  useDisclosure,
} from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import {
  IconPickerProps,
  LucidIconKey,
  cn,
  useIconPicker,
} from "@workspace/ui";
import { getLucideIconComponent } from "@workspace/utils";
import { Search, SquareDashedMousePointer } from "lucide-react";
import React, { useState } from "react";
import { Controller, FieldValues } from "react-hook-form";

export function IconPicker<T extends FieldValues = FieldValues>({
  control,
  name,
  label,
  defaultIcon,
  className,
  classNames,
  triggerProps,
  onChange,
  ...modalProps
}: IconPickerProps<T>) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [searchTerm, setSearchTerm] = useState("");
  const { filteredIcons, isEmpty } = useIconPicker({
    searchTerm,
  });
  const { locale } = useI18n();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange: onChangeField } }) => {
        const selectedIconName = value || defaultIcon;
        const LucideIcon = selectedIconName
          ? getLucideIconComponent(selectedIconName)
          : null;

        return (
          <div className={cn("h-fit gap-3 flex flex-col", className)}>
            <p className="font-bold">{label}</p>

            <Button
              color="primary"
              variant="ghost"
              size="sm"
              className={cn("w-fit", classNames?.trigger)}
              onPress={onOpen}
              startContent={
                LucideIcon ? (
                  <LucideIcon className="size-5 min-w-5 max-w-5" />
                ) : null
              }
              {...triggerProps}
            >
              {selectedIconName || (
                <SquareDashedMousePointer className="size-5" />
              )}
            </Button>

            <Modal
              isOpen={isOpen}
              onOpenChange={onOpenChange}
              placement="center"
              size="5xl"
              {...modalProps}
            >
              <ModalContent>
                <ModalHeader className="flex flex-col gap-1">
                  <h2 className="text-xl font-semibold">{label}</h2>
                </ModalHeader>

                <ModalBody className="gap-4 overflow-y-scroll min-h-[40vh] max-h-[70vh]">
                  <Input
                    placeholder={locale?.common?.global?.search?.button}
                    value={searchTerm}
                    onValueChange={setSearchTerm}
                    variant="faded"
                    radius="sm"
                    size="sm"
                    classNames={classNames?.searchInput}
                    startContent={<Search className="size-4" />}
                    isClearable
                    onClear={() => setSearchTerm("")}
                  />

                  <div className="grid grid-cols-4 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-2 w-full">
                    {filteredIcons?.map(({ Icon, name }) => (
                      <Button
                        key={name}
                        variant="flat"
                        size="lg"
                        className="m-auto"
                        startContent={<Icon className="size-6" />}
                        isIconOnly
                        onPress={() => {
                          onChangeField(name);
                          onOpenChange();
                          onChange?.(name as LucidIconKey);
                        }}
                      />
                    ))}
                  </div>

                  {isEmpty && <p className="mx-auto my-20">No icons found</p>}
                </ModalBody>
              </ModalContent>
            </Modal>
          </div>
        );
      }}
    />
  );
}
