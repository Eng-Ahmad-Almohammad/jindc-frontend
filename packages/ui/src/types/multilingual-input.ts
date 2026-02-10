import { AccordionProps, InputProps, TextAreaProps } from "@heroui/react";
import { ReactNode } from "react";
import { Control } from "react-hook-form";

export type MultilingualInputProps = Omit<AccordionProps, "children"> & {
  withTitle?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any, any>;
  nameAr: string;
  nameEn: string;
  label?: string;
  className?: string;
  classNames?: InputProps["classNames"] | TextAreaProps["classNames"];
  titleClassNames?: string;
  defaultValueAr?: string | null | undefined;
  defaultValueEn?: string | null | undefined;
  description?: string;
  isRequiredAr?: boolean;
  isRequiredEn?: boolean;
  errorMessage?: string;
  inputType: "input" | "textarea";
  onChangeAr?: (value: string) => void;
  onChangeEn?: (value: string) => void;
  inputProps?: InputProps;
  textareaProps?: TextAreaProps;
  withCounter?: boolean;
  endContent?: ReactNode;
  withAccordion?: boolean;
  containerClassName?: string;
};
