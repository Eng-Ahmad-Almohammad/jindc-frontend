import {
  ApiClientProps,
  CustomResponse,
  refineBody,
  refineRequest,
  refreshAccessToken,
  responseInterceptor,
} from "@workspace/api";
import { getLocales } from "@workspace/i18n";

export async function apiPatch<ResType, ReqType>({
  body,
  ...props
}: ApiClientProps<ReqType>): Promise<CustomResponse<ResType>> {
  try {
    const {
      refinedUrl,
      refinedHeaders,
      locale,
      cacheProps: {
        cache,
        // next
      },
    } = await refineRequest(props);

    const refinedBody = await refineBody<ReqType>({
      body,
      isFormData: props.isFormData,
    });

    const response = await fetch(refinedUrl, {
      method: "PATCH",
      headers: refinedHeaders,
      cache,
      // next,
      body: refinedBody,
    });

    if (response?.status === 401) {
      const tokens = await refreshAccessToken(props);

      if (tokens) {
        return await apiPatch<ResType, ReqType>({
          ...props,
          body,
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

    const parsedResponse = await response?.json();

    return await responseInterceptor<ResType, ReqType>({
      response: parsedResponse,
      request: props,
      locale,
    });
  } catch (error) {
    const locale = getLocales(props.lang);
    console.error("Error at apiPatch: ", error);

    return {
      data: null,
      success: false,
      message: locale.toasts.ERROR_OCCURRED,
    };
  }
}
