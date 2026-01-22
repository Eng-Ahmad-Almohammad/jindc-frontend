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
}: {
  note: Note;
  replies: Record<string, string>;
  handleSubmitReply: (id: string, note: string) => void;
}) {
  const { locale } = useI18n();
  const { control, watch } = useForm<{ reply: string }>({
    defaultValues: {
      reply: replies[String(note.id)] || "",
    },
  });
  const replyValue = watch("reply");
  const { sendNote } = locale.user.noteManagement;
  return (
    <div
      className="bg-default-100 rounded-lg p-4 space-y-5"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Note Content */}
      <div>
        <p className="text-sm font-semibold mb-1">{sendNote.noteText}</p>
        <p className="text-sm leading-relaxed">{note.feedback}</p>
      </div>

      {/* Reply Section */}
      <div className="space-y-2">
        <CustomTextarea
          control={control}
          size="lg"
          maxLength={5000}
          classNames={{
            inputWrapper: "bg-white",
          }}
          minRows={10}
          label={sendNote.reply}
          name="reply"
          value={note.reply}
          isDisabled={note.status === "closed"}
        />
        {note.status !== "closed" && (
          <div className="flex justify-end">
            <Button
              color="primary"
              size="sm"
              isDisabled={!replyValue?.trim()}
              onPress={() => {
                handleSubmitReply(String(note.id), replyValue || "");
              }}
            >
              {sendNote.sendReply}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
