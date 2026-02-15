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

  const { errorMessages, toastMessages } = locale.web.sendNotes;

  const { control, handleSubmit, watch } = useForm<NotesSchema>({
    mode: "all",
    resolver: zodResolver(notesSchema({ errorMessages })),
  });
  const { data: categories } = useGetCategories();
  console.log(categories);
  const { name, email, subject, noteText, send, cancel, subjectType } =
    locale.web.sendNotes;

  const { mutateAsync: createFeedback, isPending } = useCreateFeedback();

  const onSubmit = async (data: NotesSchema) => {
    const response = await createFeedback({ data });

    if (response?.success) {
      const referenceNumber = (response?.data as { reference_number?: string })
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
        title: response?.message || toastMessages.error,
        color: "danger",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full grid md:grid-cols-1 lg:grid-cols-2 items-start p-8 bg-white dark:bg-dark-gray-2 rounded-lg gap-9"
    >
      <CustomInput
        control={control}
        name="name"
        label={name}
        placeholder={name}
        isRequired
      />

      <CustomInput
        control={control}
        name="email"
        label={email}
        placeholder={email}
        isRequired
      />

      <CustomInput
        control={control}
        name="subject"
        label={subject}
        placeholder={subject}
        maxLength={200}
        withCounter
        isRequired
        description={`${(watch("subject") || "").length}/200`}
      />

      <CustomDropdown
        label={subjectType}
        control={control}
        name="category"
        isRequired
        options={
          categories?.data?.map((category) => ({
            id: category.id,
            label:
              localize({ lang: lang, key: "name", object: category }) || "",
          })) as SelectOption[]
        }
      />

      <CustomTextarea
        control={control}
        name="feedback"
        label={noteText}
        isRequired
        placeholder={noteText}
        className="col-span-full"
        withCounter
        minRows={10}
        maxLength={5000}
        description={`${(watch("feedback") || "").length}/5000`}
      />

      <div className="flex gap-2 col-span-full justify-end">
        <Button
          variant="solid"
          color="primary"
          type="submit"
          isLoading={isPending}
          isDisabled={isPending}
        >
          {send}
        </Button>

        <Button
          variant="solid"
          type="button"
          onPress={() => push({ href: WebRoutes.HOME_PAGE })}
          isLoading={isPending}
          isDisabled={isPending}
        >
          {cancel}
        </Button>
      </div>
    </form>
  );
}
