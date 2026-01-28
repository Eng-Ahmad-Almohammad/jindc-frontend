import * as z from "zod";

export const notesSchema = ({
  errorMessages,
}: {
  errorMessages: Record<string, string>;
}) =>
  z.object({
    name: z.string(errorMessages.required).min(2, errorMessages.minCharacters),
    email: z.string(errorMessages.required).email(errorMessages.invalidEmail),
    subject: z
      .string(errorMessages.required)
      .min(2, errorMessages.minCharacters)
      .max(199, errorMessages.maxCharacters),
    feedback: z
      .string(errorMessages.required)
      .min(2, errorMessages.minCharacters)
      .max(499, errorMessages.maxNoteText),
    category: z.string(errorMessages.required).min(1),
  });

export type NotesSchema = z.infer<ReturnType<typeof notesSchema>>;
