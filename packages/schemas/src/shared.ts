import { Locale } from "@workspace/i18n";
import { z } from "zod";

export const decimalNumberRegex = (value: string) =>
  /^-?\d+(\.\d+)?$/.test(value);

export const integerNumberRegex = (value: string) => /^-?\d+$/.test(value);

export const positiveIntegerNumberRegex = (value: string) =>
  /^\d+$/.test(value);

export const percentageRegex = (value: string) =>
  /^-?(0(\.\d+)?|1(\.0+)?)$/.test(value);

export const numberSchema = ({
  type,
  isOptional = false,
  locale,
  min,
}: {
  locale: Locale;
  type: "integer" | "decimal" | "percentage" | "positiveInteger";
  isOptional?: boolean;
  min?: number;
}) =>
  z
    .string({
      message: locale.common.global.validation.requiredField,
    })
    .refine((value) => {
      if (!value && isOptional) return true;
      if (type === "integer") return integerNumberRegex(value);
      if (min && Number(value) < min) return false;
      return true;
    }, locale.common.global.validation.invalidInteger)
    .refine((value) => {
      if (!value && isOptional) return true;
      if (type === "decimal") return decimalNumberRegex(value);
      if (min && Number(value) < min) return false;
      return true;
    }, locale.common.global.validation.invalidDecimal)
    .refine((value) => {
      if (!value && isOptional) return true;
      if (type === "percentage") return percentageRegex(value);
      return true;
    }, locale.common.global.validation.invalidPercentage)
    .refine((value) => {
      if (!value && isOptional) return true;
      if (type === "positiveInteger") return positiveIntegerNumberRegex(value);
      return true;
    }, locale.common.global.validation.invalidPositiveInteger)
    .transform((value) => Number(value));

const timeObjectSchema = z.object({
  hour: z.number(),
  minute: z.number(),
});

/** Schema for time fields; shows localized error when value is null/undefined */
export const timeSchema = ({ locale }: { locale: Locale }) =>
  z
    .union([timeObjectSchema, z.null(), z.undefined()])
    .refine((val): val is { hour: number; minute: number } => val != null, {
      message: locale.common.global.validation.invalidTime,
    });

export const compareTime = ({
  from,
  to,
  isOptional = false,
}: {
  from: { hour: number; minute: number };
  to: { hour: number; minute: number };
  isOptional?: boolean;
}) => {
  if ((!from || !to) && !isOptional) return false;

  const isHoursValid = to.hour > from.hour;
  const isHoursEqual = to.hour === from.hour;
  const isMinutesValid = to.minute > from.minute;

  if (isHoursValid) return true;
  if (isHoursEqual && isMinutesValid) return true;

  return false;
};

export const urlSchema = ({ locale }: { locale: Locale }) =>
  z
    .string({
      message: locale.common.global.validation.required,
    })
    .refine((value) => !/\s/.test(value), {
      message: locale.common.global.validation.invalidUrl,
    })
    .refine(
      (value) => {
        const trimmed = value.trim();
        if (!/^https?:\/\//i.test(trimmed)) return false;
        try {
          new URL(trimmed);
          return true;
        } catch {
          return false;
        }
      },
      { message: locale.common.global.validation.invalidUrl },
    );

export const textFieldSchema = ({
  locale,
  maxLength = 500,
  minLength = 2,
  isOptional = false,
}: {
  locale: Locale;
  maxLength?: number;
  minLength?: number;
  isOptional?: boolean;
}) => {
  const baseSchema = isOptional
    ? z.union([z.string(), z.undefined()]).transform((v) => (v ?? "").trim())
    : z
        .string({
          message: locale.common.global.validation.required,
        })
        .trim();

  return baseSchema
    .refine((value) => isOptional || value.length > 0, {
      message: locale.common.global.validation.required,
    })
    .refine((value) => value.length === 0 || value.length >= minLength, {
      message: locale.common.global.validation.minLength?.replace(
        "NUMBER",
        minLength.toString(),
      ),
    })
    .refine((value) => value.length === 0 || value.length <= maxLength, {
      message: locale.common.global.validation.maxLength?.replace(
        "NUMBER",
        maxLength.toString(),
      ),
    });
};

export const phoneNumberSchema = ({ locale }: { locale: Locale }) =>
  z
    .string({
      message: locale.common.global.validation.required,
    })
    .refine((value) => /^(00962|\+962|0)(77|78|79|2|3|5|6)\d{7}$/.test(value), {
      message: locale.common.global.validation.phone,
    });

export const colorSchema = ({ locale }: { locale: Locale }) =>
  z
    .string({
      message: locale.common.global.validation.required,
    })
    .refine((value) => /^#([0-9a-fA-F]{6})$/.test(value), {
      message: locale.common.global.validation.invalidColor,
    });

/** Password schema: min length, and at least one lowercase, uppercase, number, and special character. */
export const passwordSchema = ({
  locale,
  minLength = 8,
}: {
  locale: Locale;
  minLength?: number;
}) =>
  z
    .string({
      message: locale.common.global.validation.required,
    })
    .min(minLength, {
      message: locale.common.global.validation.passwordMinLength?.replace(
        "NUMBER",
        minLength.toString(),
      ),
    })
    .refine((value) => /[a-z]/.test(value), {
      message: locale.common.global.validation.passwordRequireLowercase,
    })
    .refine((value) => /[A-Z]/.test(value), {
      message: locale.common.global.validation.passwordRequireUppercase,
    })
    .refine((value) => /\d/.test(value), {
      message: locale.common.global.validation.passwordRequireNumber,
    })
    .refine((value) => /[^a-zA-Z0-9]/.test(value), {
      message: locale.common.global.validation.passwordRequireSpecialChar,
    });

/** Email schema using zod email validation. */
export const emailSchema = ({ locale }: { locale: Locale }) =>
  z
    .string({ message: locale.common.global.validation.required })
    .refine((v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
      message: locale.common.global.validation.email,
    });
