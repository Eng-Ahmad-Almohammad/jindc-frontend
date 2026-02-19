"use server";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { BackendEndpoints } from "@workspace/constants";
import { AuthUser, PermissionsMatrix } from "@workspace/types";

export async function getUserPermissionsAction({
  lang,
}: {
  lang: string;
}): Promise<{
  user: AuthUser | null;
  permissionsMatrix: PermissionsMatrix | null;
}> {
  const user = await apiGet<AuthUser>({
    baseUrl: BASE_BACKEND_API,
    lang,
    endpoint: BackendEndpoints.GET_CURRENT_USER_PROFILE,
  });

  if (!user?.data?.id)
    return {
      user: null,
      permissionsMatrix: null,
    };

  const permissionsMatrix: Partial<PermissionsMatrix> = {};

  user?.data?.effective_permissions?.forEach(({ code }) => {
    if (code) {
      permissionsMatrix[code] = true;
    }
  });

  if (!permissionsMatrix)
    return {
      user: null,
      permissionsMatrix: null,
    };

  return {
    user: user?.data,
    permissionsMatrix: permissionsMatrix as PermissionsMatrix,
  };
}
