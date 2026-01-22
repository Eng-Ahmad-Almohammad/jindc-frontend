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
  const { control, handleSubmit } = useForm<NotesSchema>({
    mode: "all",
    resolver: zodResolver(notesSchema(errorMessages)),
  });
  const { data: categories } = useGetCategories();
  const { mutateAsync: createFeedback } = useCreateFeedback();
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
    <section className="w-full flex flex-col gap-4 p-5 bg-white rounded-lg  justify-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full grid md:grid-cols-1 lg:grid-cols-2 items-start gap-9"
      >
        <CustomInput
          control={control}
          name="name"
          label={name}
          placeholder={name}
        />
        <CustomInput
          control={control}
          name="email"
          label={email}
          placeholder={email}
        />
        <CustomInput
          control={control}
          name="subject"
          label={subject}
          maxLength={200}
          placeholder={subject}
        />

        <CustomDropdown
          label={subjectType}
          control={control}
          name="category"
          options={
            categories?.map((category) => ({
              id: category.id,
              label:
                localize({ lang: lang, key: "name", object: category }) || "",
            })) as unknown as SelectOption[]
          }
        />
        <CustomTextarea
          className="col-span-2"
          control={control}
          name="feedback"
          label={noteText}
          minRows={10}
          maxLength={5000}
          placeholder={noteText}
        />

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
    </section>
  );
}
