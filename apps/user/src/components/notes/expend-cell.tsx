"use client";
import { Button } from "@heroui/react";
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
  replies: Record<number, string>;
  handleSubmitReply: (id: number) => void;
}) {
  const { control } = useForm();
  return (
    <div
      className="bg-default-100 rounded-lg p-4 space-y-5"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Note Content */}
      <div>
        <p className="text-sm font-semibold mb-1">نص الملاحظة</p>
        <p className="text-sm leading-relaxed">{note.note}</p>
      </div>

      {/* Reply Section */}
      <div className="space-y-2">
        <CustomTextarea control={control} label="الرد" name="reply" />

        <div className="flex justify-end">
          <Button
            color="primary"
            size="sm"
            isDisabled={!replies[note.id]?.trim()}
            onPress={() => handleSubmitReply(note.id)}
          >
            إرسال الرد
          </Button>
        </div>
      </div>
    </div>
  );
}
