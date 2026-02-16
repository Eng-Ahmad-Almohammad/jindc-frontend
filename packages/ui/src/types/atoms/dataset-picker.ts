import { Control, FieldValues, Path } from "react-hook-form";

export type DatasetPickerProps<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  BASE_BACKEND_API: string;
  label: string;
  className?: string;
  onChange?: (props: {
    value: T[Path<T>] | null;
    superset_table_name?: string;
  }) => void;
  defaultValue?: T[Path<T>];
};

export type DatasetColumnsPickerProps<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  BASE_BACKEND_API: string;
  label: string;
  className?: string;
  onChange?: (value: T[Path<T>] | null) => void;
  defaultValue?: T[Path<T>];
  datasetId: string;
};

export type DatasetColumnCellProps<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  index: number;
  defaultValue?: T[Path<T>];
};

export type DatasetFolderPickerProps<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  BASE_BACKEND_API: string;
  label: string;
  className?: string;
  onChange?: (value: T[Path<T>] | null) => void;
  defaultValue?: T[Path<T>];
  query?: string;
  providers?: string[];
  type?: string[];
  enabled?: boolean;
};
