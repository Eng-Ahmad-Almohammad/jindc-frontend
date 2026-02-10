"use server";

import { BASE_BACKEND_API } from "@/constants";
import { apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { AuthUser, PermissionsMatrix } from "@workspace/types";

export async function getUserPermissionsAction({
  userId,
  lang,
}: {
  userId: string;
  lang: string;
}): Promise<{
  user: AuthUser | null;
  permissionsMatrix: PermissionsMatrix | null;
}> {
  const user = await apiGet<AuthUser>({
    baseUrl: BASE_BACKEND_API,
    lang,
    endpoint: BackendEndpoints.GET_USER_DETAILS,
    endpointReplacements: {
      USER_ID: userId,
    },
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
