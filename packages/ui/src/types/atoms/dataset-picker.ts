import {
  CustomPaginatedSupersetResponse,
  CustomResponse,
} from "@workspace/api";
import { AvailableDataset, DatasetDetails, Folder } from "@workspace/types";
import { Control, FieldValues, Path } from "react-hook-form";

export type DatasetPickerProps<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label: string;
  className?: string;
  onChange?: (props: {
    value: T[Path<T>] | null;
    superset_table_name?: string;
  }) => void;
  defaultValue?: T[Path<T>];
  isPending?: boolean;
  data?: CustomPaginatedSupersetResponse<AvailableDataset>;
  page?: number;
  setPage?: (page: number) => void;
};

export type DatasetColumnsPickerProps<T extends FieldValues = FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label: string;
  className?: string;
  onChange?: (value: T[Path<T>] | null) => void;
  defaultValue?: T[Path<T>];
  isPending?: boolean;
  data?: CustomResponse<DatasetDetails>;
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
  label: string;
  className?: string;
  onChange?: (value: T[Path<T>] | null) => void;
  defaultValue?: T[Path<T>];
  isPending?: boolean;
  data?: CustomPaginatedSupersetResponse<Folder>;
};
