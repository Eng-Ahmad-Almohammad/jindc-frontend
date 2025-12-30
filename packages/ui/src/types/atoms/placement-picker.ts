import { AvailablePlacementObject } from "@workspace/types";
import { Control, FieldValues, Path, PathValue } from "react-hook-form";

export type PlacementType = "main" | "gov" | "topic";

export type Placement = {
  id: string;
  place: PlacementType;
};
export type PlacementPickerProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label: string;
  BASE_BACKEND_API: string;
  className?: string;
  onChange?: (value: Placement[]) => void;
  defaultValue?: PathValue<T, Path<T>>;
  maxPlacementsAllowed?: number;
};

export type PlacementCardProps = {
  place: AvailablePlacementObject;
  isSelected: boolean;
  fieldValue: Placement[];
  fieldOnChange: (value: Placement[]) => void;
  onChange?: (value: Placement[]) => void;
  isActive: boolean;
  placementType: PlacementType;
};
