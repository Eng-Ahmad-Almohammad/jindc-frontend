/* eslint-disable @typescript-eslint/no-explicit-any */
import { ReactNode, isValidElement } from "react";

export function getIdFromReactNode(node: ReactNode): string | undefined {
  if (isValidElement(node) && typeof (node?.props as any)?.id === "string") {
    return (node?.props as any)?.id;
  }

  return undefined;
}
