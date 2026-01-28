import * as z from "zod";
export const createReplySchema = (errorMessages: { [key: string]: string }) =>
  z.object({
    reply: z.string()
      .min(2, errorMessages.minCharacters)
  });

export type CreateReplySchema = z.infer<ReturnType<typeof createReplySchema>>;