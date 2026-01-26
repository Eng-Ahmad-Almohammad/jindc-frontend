import { InputProps, TextAreaProps } from "@heroui/react";
import { Control, FieldValues, Path } from "react-hook-form";

export type CustomInputProps<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  Value: string;
  className?: string;
  classNames?: InputProps["classNames"] | TextAreaProps["classNames"];
  isRequired?: boolean;
  label?: string;
  inputType: "input" | "textarea";
  onChange?: (value: string) => void;
  errorMessage?: string;
};
