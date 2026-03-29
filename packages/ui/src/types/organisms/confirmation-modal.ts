import { ButtonProps, ModalProps } from "@heroui/react";
import { ReactNode } from "react";

export type ConfirmationModalProps = Omit<ModalProps, "children" | "content"> & {
  title?: string;
  content?: string | ReactNode;
  confirmBtn?: ButtonProps & {
    text?: string;
  };
  declineBtn?: ButtonProps & {
    text?: string;
  };
};
