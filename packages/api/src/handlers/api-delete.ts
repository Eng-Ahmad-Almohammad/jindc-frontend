import {
  ApiClientProps,
  CustomResponse,
  refineBody,
  refineRequest,
  refreshAccessToken,
  responseInterceptor,
} from "@workspace/api";
import { getLocales } from "@workspace/i18n";

export async function apiDelete<ResType, ReqType = undefined>({
  body,
  ...props
}: ApiClientProps<ReqType>): Promise<CustomResponse<ResType>> {
  try {
    const {
      refinedUrl,
      refinedHeaders,
      locale,
      cacheProps: { cache, next },
    } = await refineRequest(props);

    const refinedBody = body
      ? await refineBody<ReqType>({
          body,
          isFormData: props.isFormData,
        })
      : undefined;

    const response = await fetch(refinedUrl, {
      method: "DELETE",
      headers: refinedHeaders,
      cache,
      ...next,
      ...(refinedBody ? { body: refinedBody } : {}),
    });

    const parsedResponse = response.body ? await response?.json() : null;

    if (response?.status === 401) {
      const tokens = await refreshAccessToken(props);

      if (tokens) {
        return await apiDelete<ResType>({
          ...props,
          accessToken: tokens.newAccessToken,
          refreshToken: tokens.newRefreshToken,
        });
      } else {
        return {
          data: null,
          success: false,
          message: locale.toasts.ERROR_OCCURRED,
        };
      }
    }

    return {
      ...(await responseInterceptor<ResType, ReqType>({
        response: parsedResponse,
        request: {
          withToast: false,
          ...props,
        },
        locale,
      })),
      success: response.ok,
    };
  } catch (error) {
    const locale = getLocales(props.lang);
    console.error("Error at apiDelete: ", error);

    return {
      data: null,
      success: false,
      message: locale.toasts.ERROR_OCCURRED,
    };
  }
}
