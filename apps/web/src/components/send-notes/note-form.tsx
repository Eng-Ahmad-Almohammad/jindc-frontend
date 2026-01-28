"use client";

import { useCreateFeedback, useGetCategories } from "@/hooks";
import { NotesSchema, notesSchema } from "@/schemas";
import { Button, addToast } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { localize, useI18n } from "@workspace/i18n";
import { SelectOption } from "@workspace/types";
import { CustomDropdown, CustomInput, CustomTextarea } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

export function NoteForm() {
  const { locale, lang } = useI18n();
  const { push } = useCustomRouter();
  const { name, email, subject, noteText, send, cancel, subjectType } =
    locale.web.sendNotes;
  const { errorMessages, toastMessages } = locale.web.sendNotes;
  const { control, handleSubmit, watch, formState } = useForm<NotesSchema>({
    mode: "all",
    resolver: zodResolver(notesSchema({ errorMessages })),
  });
  const feedbackValue = watch("feedback") || "";
  const feedbackError = formState.errors.feedback?.message;
  const { data: categoriesData } = useGetCategories();
  const categories = categoriesData?.data || [];
  const { mutateAsync: createFeedback } = useCreateFeedback();

  const requiredLabel = (text: string) => (
    <span className="inline-flex items-center gap-1">
      <span>{text}</span>
      <span className="text-danger">*</span>
    </span>
  );

  const onSubmit = (data: NotesSchema) => {
    createFeedback({ data }).then((response) => {
      if (response.success) {
        const referenceNumber = (response.data as { reference_number?: string })
          ?.reference_number;
        const toastMessage = referenceNumber
          ? `${toastMessages.success} ${referenceNumber}`
          : toastMessages.error;

        addToast({
          title: toastMessage,
          color: "success",
        });
        push({ href: WebRoutes.HOME_PAGE });
      } else {
        addToast({
          title: response.message || toastMessages.error,
          color: "danger",
        });
      }
    });
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full grid md:grid-cols-1 lg:grid-cols-2 items-start p-8 bg-white rounded-lg gap-9"
    >
      <CustomInput
        control={control}
        name="name"
        label={requiredLabel(name)}
        placeholder={name}
      />
      <CustomInput
        control={control}
        name="email"
        label={requiredLabel(email)}
        placeholder={email}
      />
      <CustomInput
        control={control}
        name="subject"
        label={requiredLabel(subject)}
        placeholder={subject}
        maxLength={200}
        description={`${(watch("subject") || "").length}/200`}
      />

      <CustomDropdown
        label={requiredLabel(subjectType)}
        control={control}
        name="category"
        options={
          categories?.map((category) => ({
            id: category.id,
            label:
              localize({ lang: lang, key: "name", object: category }) || "",
          })) as SelectOption[]
        }
      />
      <div className="col-span-2">
        <CustomTextarea
          control={control}
          name="feedback"
          label={requiredLabel(noteText)}
          minRows={10}
          placeholder={noteText}
          maxLength={500}
          description={`${feedbackValue.length}/500`}
          classNames={{
            description: "text-xs text-left",
            errorMessage: "text-xs text-right",
            helperWrapper: "flex justify-between items-center",
          }}
        />
      </div>
      <div className="flex gap-2">
        <Button variant="solid" color="primary" type="submit">
          {send}
        </Button>
        <Button
          variant="solid"
          type="button"
          onPress={() => push({ href: WebRoutes.HOME_PAGE })}
        >
          {cancel}
        </Button>
      </div>
    </form>
  );
}
