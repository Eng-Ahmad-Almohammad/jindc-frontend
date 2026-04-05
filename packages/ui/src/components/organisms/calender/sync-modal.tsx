"use client";

import {
  Button,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalProps,
  addToast,
} from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Calendar, Copy, Info } from "lucide-react";
import React, { useCallback } from "react";

export type SyncModalProps = Omit<ModalProps, "children"> & {
  /** The calendar feed URL (e.g. webcal://...) to display and copy */
  calendarFeedUrl: string;
};

export function SyncModal({ calendarFeedUrl, ...modalProps }: SyncModalProps) {
  const { locale } = useI18n();
  const sync = locale.common.calender.syncModal;

  const handleCopyLink = useCallback(async () => {
    const url = calendarFeedUrl.replace(/^webcal:\/\//i, "https://");

    const showSuccess = () => {
      addToast({
        title: locale.toasts.COPIED_TO_CLIPBOARD,
        color: "success",
      });
    };

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        showSuccess();
        return;
      }
    } catch {
      // Fall through to execCommand fallback
    }

    try {
      const textArea = document.createElement("textarea");
      textArea.value = url;
      textArea.style.position = "fixed";
      textArea.style.left = "-9999px";
      textArea.style.top = "-9999px";
      textArea.setAttribute("readonly", "");
      document.body.appendChild(textArea);
      textArea.select();
      textArea.setSelectionRange(0, url.length);

      const successful = document.execCommand("copy");
      document.body.removeChild(textArea);

      if (successful) {
        showSuccess();
      } else {
        console.error("Copy command failed");
        addToast({
          title: locale.toasts.ERROR_OCCURRED,
          color: "danger",
        });
      }
    } catch (error) {
      console.error("Error copying calendar feed URL:", error);
      addToast({
        title: locale.toasts.ERROR_OCCURRED,
        color: "danger",
      });
    }
  }, [
    calendarFeedUrl,
    locale.toasts.COPIED_TO_CLIPBOARD,
    locale.toasts.ERROR_OCCURRED,
  ]);

  return (
    <Modal placement="center" size="xl" {...modalProps}>
      <ModalContent>
        <ModalHeader className="flex items-start justify-start gap-2 bg-primary text-primary-foreground rounded-t-xl">
          {sync.title}
        </ModalHeader>
        <ModalBody className="pb-6 pt-5 gap-5">
          <div className="space-y-2">
            <p className="text-sm text-default-700">{sync.copyLinkPrompt}</p>
            <div className="flex flex-col  gap-2">
              <Input
                aria-readonly
                readOnly
                value={calendarFeedUrl}
                size="sm"
                classNames={{ input: "font-mono text-sm" }}
                className="flex-1"
              />
              <Button
                color="primary"
                size="sm"
                startContent={<Copy className="size-4" />}
                onPress={handleCopyLink}
                className="self-end rounded-md"
              >
                {sync.copyLinkButton}
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-default-800">
              {sync.howToAdd}
            </h3>
            <ul className="space-y-3">
              <li className="flex gap-3 items-start">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-500 text-white text-sm font-bold">
                  G
                </span>
                <div>
                  <p className="font-medium text-default-800 text-sm">
                    {sync.googleCalendar}
                  </p>
                  <p className="text-default-500 text-sm">{sync.googleSteps}</p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#0078d4] text-white">
                  <Calendar className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="font-medium text-default-800 text-sm">
                    {sync.outlookCalendar}
                  </p>
                  <p className="text-default-500 text-sm">
                    {sync.outlookSteps}
                  </p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded text-default-600">
                  <Calendar className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="font-medium text-default-800 text-sm">
                    {sync.appleCalendar}
                  </p>
                  <p className="text-default-500 text-sm">{sync.appleSteps}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="flex gap-2 rounded-lg bg-primary-50 dark:bg-primary-500/10 p-3 text-primary-700 dark:text-primary-300">
            <Info className="size-5 shrink-0 mt-0.5" aria-hidden />
            <p className="text-sm">{sync.infoNote}</p>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
