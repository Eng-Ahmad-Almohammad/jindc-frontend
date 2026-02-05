import { PermissionCode, PermissionsMatrix } from "@workspace/types";

/**
 * Checks if the user has all the required permissions
 *
 * @param permissions - The permissions required to pass
 * @param permissionsMatrix - The permissions user has
 */
export function isAuthorized({
  permissions = [],
  permissionsMatrix,
  operation = "and",
}: {
  operation?: "and" | "or";
  permissions: PermissionCode[];
  permissionsMatrix: Partial<PermissionsMatrix> | undefined | null;
}) {
  if (!permissionsMatrix) return false;
  if (permissions?.length === 0) return true;

  if (operation === "or")
    return permissions.some(
      (permission) => permissionsMatrix?.[permission] ?? false,
    );

  return permissions.every(
    (permission) => permissionsMatrix?.[permission] ?? false,
  );
}
