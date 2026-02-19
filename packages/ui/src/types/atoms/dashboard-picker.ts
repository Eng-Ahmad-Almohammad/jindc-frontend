import { CustomPaginatedResponse, CustomResponse } from "@workspace/api";
import { AvailableDashboard, Section } from "@workspace/types";
import { Control, FieldValues, Path } from "react-hook-form";

export type DashboardPickerProps<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label: string;
  className?: string;
  onChange?: (value: T[Path<T>] | null) => void;
  defaultValue?: T[Path<T>];
  isPending?: boolean;
  data?: CustomPaginatedResponse<AvailableDashboard>;
};

export type DashboardPlacementPickerProps<T extends FieldValues = FieldValues> =
  {
    control: Control<T>;
    name: Path<T>;
    label: string;
    className?: string;
    onChange?: (value: T[Path<T>] | null) => void;
    defaultValue?: T[Path<T>];
    query?: string;
    isPending?: boolean;
    data?: CustomResponse<{
      sections: Section[];
    }>;
  };
