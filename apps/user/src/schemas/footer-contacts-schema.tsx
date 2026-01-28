import * as z from "zod";

export const footerContactsSchema = () =>
  z.object({
    facebook: z.string().optional(),
    linkedin: z.string().optional(),
    twitter: z.string().optional(),
  });

export type FooterContactsSchema = z.infer<
  ReturnType<typeof footerContactsSchema>
>;
