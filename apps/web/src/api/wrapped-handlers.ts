"use server";

import {
  ApiClientProps,
  CustomPaginatedResponse,
  CustomResponse,
  apiDelete as apiDeleteBase,
  apiDeleteWithBody as apiDeleteWithBodyBase,
  apiGet as apiGetBase,
  apiGetPaginated as apiGetPaginatedBase,
  apiPatch as apiPatchBase,
  apiPost as apiPostBase,
  apiPut as apiPutBase,
} from "@workspace/api";

import { getAuthProps } from "./auth-props";

/** Injects app onTokensRefreshed so 401 refresh can set cookies in this app. */
async function withAuthProps<T extends ApiClientProps<unknown>>(
  props: T,
): Promise<T> {
  return {
    ...(await getAuthProps()),
    ...props,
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

export async function apiDeleteWithBody<ResType, ReqType>(
  props: ApiClientProps<ReqType>,
): Promise<CustomResponse<ResType>> {
  return apiDeleteWithBodyBase<ResType, ReqType>(await withAuthProps(props));
}
