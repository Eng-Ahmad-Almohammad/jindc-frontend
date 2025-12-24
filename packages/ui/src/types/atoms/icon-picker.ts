import { ButtonProps, InputProps, ModalProps } from "@heroui/react";
import { Control } from "react-hook-form";

export type IconPickerProps = Omit<ModalProps, "children" | "isOpen" | "onOpenChange"> & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any, any>;
  name: string;
  defaultIcon?: string;
  className?: string;
  classNames?: {
    trigger?: string;
    modal?: string;
    searchInput?: InputProps["classNames"];
    iconGrid?: string;
    iconCard?: string;
  };
  triggerProps?: ButtonProps;
  placeholder?: string;
  searchPlaceholder?: string;
};

