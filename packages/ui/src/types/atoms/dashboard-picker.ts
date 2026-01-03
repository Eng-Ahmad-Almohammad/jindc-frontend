import { Control, FieldValues, Path } from "react-hook-form";

export type DashboardPickerProps<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  BASE_BACKEND_API: string;
  label: string;
  className?: string;
  onChange?: (value: T[Path<T>] | null) => void;
  defaultValue?: T[Path<T>];
};

export type DashboardPlacementPickerProps<T extends FieldValues = FieldValues> =
  {
    control: Control<T>;
    name: Path<T>;
    BASE_BACKEND_API: string;
    label: string;
    className?: string;
    onChange?: (value: T[Path<T>] | null) => void;
    defaultValue?: T[Path<T>];
    query?: string;
  };
