"use server";

import { clearSession, getCookieAction, onTokensRefreshed } from "@/actions";
import {
  ApiClientProps,
  CustomPaginatedResponse,
  CustomResponse,
  apiDelete as apiDeleteBase,
  apiGet as apiGetBase,
  apiGetPaginated as apiGetPaginatedBase,
  apiPatch as apiPatchBase,
  apiPost as apiPostBase,
  apiPut as apiPutBase,
} from "@workspace/api";
import { PreservedKeys } from "@workspace/constants";

/** Injects app onTokensRefreshed so 401 refresh can set cookies in this app. */
async function withAuthProps<T extends ApiClientProps<unknown>>(
  props: T,
): Promise<T> {
  return {
    ...props,
    accessToken: await getCookieAction({ key: PreservedKeys.ACCESS_TOKEN }),
    refreshToken: await getCookieAction({ key: PreservedKeys.REFRESH_TOKEN }),
    onTokensRefreshed,
    clearSession,
  };
}

export async function apiGet<ResType>(
  props: ApiClientProps<null>,
): Promise<CustomResponse<ResType>> {
  return apiGetBase<ResType>(await withAuthProps(props));
}

export async function apiGetPaginated<ResType>(
  props: ApiClientProps<null>,
): Promise<CustomPaginatedResponse<ResType>> {
  return apiGetPaginatedBase<ResType>(await withAuthProps(props));
}

export async function apiPost<ResType, ReqType>(
  props: ApiClientProps<ReqType>,
): Promise<CustomResponse<ResType>> {
  return apiPostBase<ResType, ReqType>(await withAuthProps(props));
}

export async function apiPut<ResType, ReqType>(
  props: ApiClientProps<ReqType>,
): Promise<CustomResponse<ResType>> {
  return apiPutBase<ResType, ReqType>(await withAuthProps(props));
}

export async function apiPatch<ResType, ReqType>(
  props: ApiClientProps<ReqType>,
): Promise<CustomResponse<ResType>> {
  return apiPatchBase<ResType, ReqType>(await withAuthProps(props));
}

export async function apiDelete<ResType>(
  props: ApiClientProps<null>,
): Promise<CustomResponse<ResType>> {
  return apiDeleteBase<ResType>(await withAuthProps(props));
}
