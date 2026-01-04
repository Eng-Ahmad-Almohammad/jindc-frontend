import { kebabToPascal } from "@workspace/utils";
import * as LucideIcons from "lucide-react";
import React from "react";

export function getLucideIconComponent(
  icon?: string,
): React.ComponentType<{ className?: string }> | undefined {
  if (!icon || !LucideIcons[kebabToPascal(icon) as keyof typeof LucideIcons]) {
    return undefined;
  }

  return LucideIcons[
    kebabToPascal(icon) as keyof typeof LucideIcons
  ] as React.ComponentType<{ className?: string }>;
}
