import { CustomPaginatedSupersetResponse } from "@workspace/api";
import { AvailableChart } from "@workspace/types";
import { Control, FieldValues, Path } from "react-hook-form";

export type BigNumberPickerProps<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label: string;
  className?: string;
  onChange?: (value: T[Path<T>] | null) => void;
  defaultValue?: T[Path<T>];
  isPending?: boolean;
  data?: CustomPaginatedSupersetResponse<AvailableChart>;
  page?: number;
  setPage?: (page: number) => void;
};
