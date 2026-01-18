import * as z from "zod";

export const footerPoliciesSchema = () =>
  z.object({
    publishPolicy: z.string().min(2).max(5000),
    accessPolicy: z.string().min(2).max(5000),
    termsConditions: z.string().min(2).max(5000),
    privacyPolicy: z.string().min(2).max(5000),
    usagePolicy: z.string().min(2).max(5000),
    portalBrief: z.string().min(2).max(5000),
    disclaimer: z.string().min(2).max(5000),
    rightToInformation: z.string().min(2).max(5000),
  });

export type FooterPoliciesSchema = z.infer<
  ReturnType<typeof footerPoliciesSchema>
>;
