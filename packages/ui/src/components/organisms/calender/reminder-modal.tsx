"use client";

import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalProps,
} from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Bell, Clock, Save } from "lucide-react";
import React, { useCallback, useMemo, useState } from "react";

type ReminderOptionKey = "day" | "week";

const ReminderOptions: Array<{
  key: ReminderOptionKey;
}> = [{ key: "week" }, { key: "day" }];

export type ReminderModalProps = Omit<ModalProps, "children"> & {
  eventId: string | number;
  onSave?: (args: {
    eventId: string | number;
    option: ReminderOptionKey;
  }) => void | Promise<void>;
};

export function ReminderModal({
  eventId,
  onSave,
  ...modalProps
}: ReminderModalProps) {
  const { locale, lang } = useI18n();
  const reminderLocale = locale.common.calender.reminderModal;
  const [selected, setSelected] = useState<ReminderOptionKey>("day");
  const [isSaving, setIsSaving] = useState(false);

  const isRtl = lang === "ar";

  const options = useMemo(
    () =>
      ReminderOptions.map(({ key }) => {
        const label =
          key === "day"
            ? reminderLocale.options.beforeDay
            : reminderLocale.options.beforeWeek;
        const description =
          key === "day"
            ? reminderLocale.descriptions.beforeDay
            : reminderLocale.descriptions.beforeWeek;
        return { key, label, description };
      }),
    [
      reminderLocale.descriptions.beforeDay,
      reminderLocale.descriptions.beforeWeek,
      reminderLocale.options.beforeDay,
      reminderLocale.options.beforeWeek,
    ],
  );

  const closeModal = useCallback(() => {
    modalProps.onOpenChange?.(false);
  }, [modalProps]);

  const handleSave = useCallback(async () => {
    if (!onSave) {
      closeModal();
      return;
    }

    setIsSaving(true);
    try {
      await onSave({ eventId, option: selected });
      closeModal();
    } finally {
      setIsSaving(false);
    }
  }, [closeModal, eventId, onSave, selected]);

  return (
    <Modal placement="center" size="xl" {...modalProps}>
      <ModalContent>
        <ModalHeader className="flex items-center  gap-3 bg-primary text-primary-foreground rounded-t-xl px-5 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
            <Bell className="size-5" aria-hidden />
          </div>
          <div className=" text-center text-lg font-semibold">
            {reminderLocale.title}
          </div>
        </ModalHeader>

        <ModalBody className="pb-6 pt-6 gap-5" dir={isRtl ? "rtl" : "ltr"}>
          <div className="space-y-3">
            <p className="text-default-700 font-medium">
              {reminderLocale.pickTime}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {options.map((option) => {
                const isSelected = selected === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setSelected(option.key)}
                    className={[
                      "relative w-full rounded-xl border p-6 text-start transition-colors",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                      isSelected
                        ? "border-primary bg-primary-50 dark:bg-primary-500/10"
                        : "border-default-200 bg-white hover:bg-default-50",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={[
                            "flex h-10 w-10 items-center justify-center rounded-full",
                            isSelected
                              ? "bg-primary text-primary-foreground"
                              : "bg-default-100 text-default-600",
                          ].join(" ")}
                        >
                          <Clock className="size-5" aria-hidden />
                        </span>
                        <div>
                          <div className="text-base font-semibold text-default-800">
                            {option.label}
                          </div>
                          <div className="text-sm text-default-500">
                            {option.description}
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between gap-3">
            <Button
              color="primary"
              className="h-12 flex-1"
              onPress={handleSave}
              isLoading={isSaving}
              isDisabled={isSaving}
              startContent={<Save className="size-4" aria-hidden />}
            >
              {reminderLocale.actions.save}
            </Button>{" "}
            <Button
              variant="flat"
              className="h-12 flex-1 bg-default-200 text-default-800"
              onPress={closeModal}
              isDisabled={isSaving}
            >
              {reminderLocale.actions.cancel}
            </Button>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
