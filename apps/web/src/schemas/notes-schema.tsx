import * as z from "zod";

export const notesSchema = (errorMessages: { [key: string]: string }) =>
  z.object({
    name: z.string().min(2, errorMessages.required),
    email: z
      .string()
      .min(1, errorMessages.required)
      .email(errorMessages.invalidEmail),
    subject: z
      .string()
      .min(1, errorMessages.required)
      .min(2, errorMessages.minCharacters)
      .max(200, errorMessages.maxCharacters),
    noteText: z
      .string()
      .min(1, errorMessages.required)
      .min(2, errorMessages.minCharacters)
      .max(500, errorMessages.maxNoteText),
    subjectType: z.string().min(1, errorMessages.required),
  });

export type NotesSchema = z.infer<ReturnType<typeof notesSchema>>;
