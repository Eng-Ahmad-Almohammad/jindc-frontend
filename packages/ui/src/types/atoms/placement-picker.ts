import { CustomResponse } from "@workspace/api";
import {
  AvailableKpiPlacement,
  AvailablePlacementObject,
} from "@workspace/types";
import { Control, FieldValues, Path, PathValue } from "react-hook-form";

export type PlacementType = "main" | "gov" | "topic" | "section";

export type Placement = {
  id: string;
  name?: string;
  place: PlacementType;
};
export type PlacementPickerProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label: string;
  className?: string;
  onChange?: (value: Placement[]) => void;
  defaultValue?: PathValue<T, Path<T>>;
  isPending?: boolean;
  data?: CustomResponse<AvailableKpiPlacement>;
  isMultiple?: boolean;
};

export type PlacementCardProps = {
  place: AvailablePlacementObject;
  isSelected: boolean;
  fieldValue: Placement[];
  fieldOnChange: (value: Placement[]) => void;
  onChange?: (value: Placement[]) => void;
  placementType: PlacementType;
  isMultiple?: boolean;
};
