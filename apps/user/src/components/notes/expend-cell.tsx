"use client";
import { Button } from "@heroui/react";
import { useI18n } from "@workspace/i18n";
import { Note } from "@workspace/types";
import { CustomTextarea } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

export function ExpendCell({
  note,
  replies,
  handleSubmitReply,
  isLoading,
}: {
  note: Note;
  replies: string;
  handleSubmitReply: (id: string, replyValue: string) => void;
  isLoading: boolean;
}) {
  const { locale } = useI18n();

  const { control, watch } = useForm<{ reply: string }>({
    defaultValues: {
      reply: replies || "",
    },
  });

  const replyValue = watch("reply");
  const { sendNote } = locale.user.noteManagement;

  return (
    <div
      className="bg-default-100 rounded-lg p-4 space-y-5"
      onClick={(e) => e.stopPropagation()}
    >
      <div>
        <p className="text-sm font-semibold mb-1">{sendNote.noteText}</p>
        <p className="text-sm leading-relaxed">{note.feedback}</p>
      </div>

      <div className="space-y-2 flex flex-col items-end">
        <CustomTextarea
          control={control}
          size="lg"
          classNames={{
            inputWrapper: `${note.status !== "open" ? "bg-gray-100 dark:bg-[#18181b]" : "bg-white dark:bg-[#18181b]"}`,
          }}
          minRows={10}
          label={sendNote.reply}
          readOnly={note.status !== "open"}
          name="reply"
          maxLength={5000}
          description={`${replyValue?.length}/5000`}
        />

        {note.status === "open" && (
          <Button
            color="primary"
            size="sm"
            isDisabled={!replyValue?.trim() || isLoading}
            isLoading={isLoading}
            onPress={() => {
              handleSubmitReply(String(note.id), replyValue || "");
            }}
          >
            {sendNote.sendReply}
          </Button>
        )}
      </div>
    </div>
  );
}
