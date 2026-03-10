import { ChipProps } from "@heroui/react";
import { CitizenApplicationStatus } from "@workspace/types";

export type ApplicationStatusChipProps = ChipProps & {
  status?: CitizenApplicationStatus;
};
