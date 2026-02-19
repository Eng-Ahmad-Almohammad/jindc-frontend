import { Permission, PermissionTree } from "@workspace/types";

type ModelGroup = {
  app: string;
  model: string;
  permissions: Permission[];
};

export function getModelGroups(
  tree: PermissionTree | null | undefined,
): ModelGroup[] {
  if (!tree) return [];

  const groups: ModelGroup[] = [];

  for (const app of Object.keys(tree)) {
    const models = tree[app];

    if (!models || typeof models !== "object") continue;

    for (const model of Object.keys(models)) {
      const actions = models[model];

      if (!actions || typeof actions !== "object") continue;

      const permissions = Object.values(actions).filter(
        (p): p is Permission => p != null && typeof p === "object" && "id" in p,
      );

      if (permissions.length > 0) {
        groups.push({ app, model, permissions });
      }
    }
  }
  return groups;
}
