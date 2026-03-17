import type { Directorate } from "@workspace/types";
import type { Control, FieldValues, Path } from "react-hook-form";

export type DirectorateContentProps<
  TFieldValues extends FieldValues = FieldValues,
> = {
  canChangeDirectorate?: boolean;
  isDirectoratesPending: boolean;
  directorates: Directorate[];
  lang: "ar" | "en";
  control?: Control<TFieldValues>;
  name?: Path<TFieldValues>;
};

