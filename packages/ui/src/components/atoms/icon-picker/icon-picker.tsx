"use client";

import {
  Button,
  Card,
  CardBody,
  CardFooter,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  useDisclosure,
} from "@heroui/react";
import { IconPickerProps, cn } from "@workspace/ui";
import { AArrowDown, Search, Smile } from "lucide-react";
import React, { useState } from "react";
import { Controller } from "react-hook-form";

export function IconPicker({
  control,
  name,
  defaultIcon = "Smile",
  className,
  classNames,
  triggerProps,
  placeholder = "Select an icon",
  searchPlaceholder = "Search icons...",
  ...modalProps
}: IconPickerProps) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [searchTerm, setSearchTerm] = useState("");

  const allIcons = [
    {
      name: "Smile",
      icon: <Smile className="size-5" />,
    },
    {
      name: "ArrowDown",
      icon: <AArrowDown className="size-5" />,
    },
  ];

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value } }) => {
        const selectedIconName = value || defaultIcon;

        return (
          <>
            <Button
              variant="flat"
              className={cn("justify-start", classNames?.trigger, className)}
              onPress={onOpen}
              startContent={<Smile className="size-5" />}
              {...triggerProps}
            >
              {selectedIconName}
            </Button>

            <Modal
              isOpen={isOpen}
              onOpenChange={onOpenChange}
              placement="center"
              {...modalProps}
            >
              <ModalContent>
                <ModalHeader className="flex flex-col gap-1">
                  <h2 className="text-xl font-semibold">{placeholder}</h2>
                </ModalHeader>

                <ModalBody className="gap-4">
                  <Input
                    placeholder={searchPlaceholder}
                    value={searchTerm}
                    onValueChange={setSearchTerm}
                    variant="faded"
                    radius="sm"
                    size="sm"
                    classNames={classNames?.searchInput}
                    startContent={<Search />}
                    isClearable
                    onClear={() => setSearchTerm("")}
                  />

                  <div className="grid grid-cols-3 gap-2 w-full">
                    {allIcons.map((icon) => (
                      <Card key={icon.name} className="w-full">
                        <CardBody className="flex flex-col items-center justify-center">
                          {icon.icon}
                        </CardBody>

                        <CardFooter>
                          <span>{icon.name}</span>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </ModalBody>
              </ModalContent>
            </Modal>
          </>
        );
      }}
    />
  );
}
