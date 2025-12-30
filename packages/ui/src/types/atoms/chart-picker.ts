import { Control, FieldValues, Path } from "react-hook-form";

export type BigNumberPickerProps<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label: string;
  className?: string;
  BASE_BACKEND_API: string;
  onChange?: (value: T[Path<T>] | null) => void;
  defaultValue?: T[Path<T>];
};
