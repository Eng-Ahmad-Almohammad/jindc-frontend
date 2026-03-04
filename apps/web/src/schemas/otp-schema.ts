import { Locale } from "@workspace/i18n";
import * as z from "zod";

const OTP_LENGTH = 6;

export const otpSchema = ({ locale }: { locale: Locale }) =>
  z.object({
    code: z
      .string()
      .min(1, { message: locale.common.global.validation.required })
      .length(OTP_LENGTH, {
        message: locale.web.auth.otpPage.invalidLength,
      })
      .regex(/^\d+$/, {
        message: locale.web.auth.otpPage.digitsOnly,
      }),
  });

export type OtpSchema = z.infer<ReturnType<typeof otpSchema>>;

export const OTP_LENGTH_CONST = OTP_LENGTH;
