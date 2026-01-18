"use client";

import { NotesSchema, notesSchema } from "@/schemas";
import { Button } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { WebRoutes } from "@workspace/constants";
import { useCustomRouter } from "@workspace/hooks";
import { useI18n } from "@workspace/i18n";
import { CustomDropdown, CustomInput, CustomTextarea } from "@workspace/ui";
import React from "react";
import { useForm } from "react-hook-form";

export function NoteForm() {
  const { locale } = useI18n();
  const { push } = useCustomRouter();
  const { name, email, subject, noteText, send, cancel, subjectType } =
    locale.web.sendNotes;
  const { errorMessages, subjectsTypesItems } = locale.web.sendNotes;
  const { control, handleSubmit, setValue } = useForm<NotesSchema>({
    mode: "all",
    resolver: zodResolver(notesSchema(errorMessages)),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      noteText: "",
      subjectType: "",
    },
  });

  const subjectsTypes = [
    { id: "1", label: subjectsTypesItems.suggestion },
    {
      id: "2",
      label: subjectsTypesItems.technicalError,
    },
    {
      id: "3",
      label: subjectsTypesItems.inaccurateData,
    },
  ];
  const onSubmit = (data: NotesSchema) => {
    console.log(data);
  };
  return (
    <section className="w-full flex flex-col gap-4 p-5 bg-white rounded-lg  justify-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full grid md:grid-cols-1 lg:grid-cols-2 items-start gap-9"
      >
        <CustomInput control={control} name="name" label={name} />
        <CustomInput control={control} name="email" label={email} />
        <CustomInput
          control={control}
          name="subject"
          label={subject}
          maxLength={200}
        />

        <CustomDropdown
          label={subjectType}
          control={control}
          name="subjectType"
          options={subjectsTypes}
          onValueChange={(value) => {
            setValue("subjectType", value as unknown as string);
          }}
        />
        <CustomTextarea
          className="col-span-2"
          control={control}
          name="noteText"
          label={noteText}
          minRows={10}
          maxLength={5000}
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
