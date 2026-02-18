import { ChipProps } from "@heroui/react";
import { WorkflowStatus } from "@workspace/types";

export type WorkflowStatusChipProps = ChipProps & {
  status?: WorkflowStatus;
};
