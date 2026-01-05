"use client";

import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Tooltip,
  useDisclosure,
} from "@heroui/react";
import { ModalProps } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Table2Icon } from "lucide-react";
import React from "react";

interface TopicTrendTableModalProps extends Omit<ModalProps, "children"> {
  data?: Array<{
    date?: string;
    value?: string;
  }>;
}

export function TopicTrendTableModal({
  data = [],
  ...props
}: TopicTrendTableModalProps) {
  const { locale } = useI18n();
  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();

  const { chartTable } = locale.web.landingPage;
  const { chartActions } = locale.web.landingPage;

  return (
    <>
      <Tooltip content={chartActions.viewTable}>
        <Button
          variant="light"
          size="sm"
          isIconOnly
          startContent={<Table2Icon className={"size-4"} />}
          onPress={onOpen}
        />
      </Tooltip>

      <Modal
        size="2xl"
        placement="center"
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        onClose={onClose}
        {...props}
      >
        <ModalContent>
          {() => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                {chartTable.title}
              </ModalHeader>

              <ModalBody>
                <Table aria-label={chartTable.title} className="max-h-[80vh]">
                  <TableHeader>
                    <TableColumn>{chartTable.date}</TableColumn>
                    <TableColumn>{chartTable.value}</TableColumn>
                  </TableHeader>

                  <TableBody emptyContent={chartTable.noData}>
                    {data?.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          {item.date
                            ? new Date(item.date).getFullYear()
                            : chartTable.notAvailable}
                        </TableCell>
                        <TableCell>
                          {item.value || chartTable.notAvailable}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
