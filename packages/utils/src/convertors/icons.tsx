import { kebabToPascal } from "@workspace/utils";
import * as LucideIcons from "lucide-react";
import { CSSProperties, ComponentType } from "react";

export function getLucideIconComponent(
  icon?: string,
): ComponentType<{ className?: string; style?: CSSProperties }> | undefined {
  if (!icon || !LucideIcons[kebabToPascal(icon) as keyof typeof LucideIcons]) {
    return undefined;
  }

  return LucideIcons[
    kebabToPascal(icon) as keyof typeof LucideIcons
  ] as ComponentType<{ className?: string; style?: CSSProperties }>;
}
