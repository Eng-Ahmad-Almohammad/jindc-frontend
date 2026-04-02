"use server";

import {
  ApiClientProps,
  CustomResponse,
  refineRequest,
  refreshAccessToken,
  responseInterceptor,
} from "@workspace/api";
import { getLocales } from "@workspace/i18n";

export async function apiGet<ResType>(
  props: ApiClientProps<null>,
): Promise<CustomResponse<ResType>> {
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

    const response = await fetch(refinedUrl, {
      method: "GET",
      headers: refinedHeaders,
      cache,
      //   next,
    });

    if (response?.status > 399) {
      console.error("Error at apiGet: ", response);
    }

    if (response?.status === 401) {
      const tokens = await refreshAccessToken(props);

      if (tokens)
        return await apiGet<ResType>({
          ...props,
          accessToken: tokens.newAccessToken,
          refreshToken: tokens.newRefreshToken,
        });

      await props.clearSession?.();

      return {
        data: null,
        success: false,
        message: locale.toasts.ERROR_OCCURRED,
      };
    }

    const parsedResponse = await response?.json();

    const refinedResponse = await responseInterceptor<ResType, null>({
      response: parsedResponse,
      request: {
        withToast: false,
        ...props,
      },
      locale,
    });

    return refinedResponse;
  } catch (error) {
    const locale = getLocales(props.lang);
    console.error("Error at apiGet: ", error);

    return {
      data: null,
      success: false,
      message: locale.toasts.ERROR_OCCURRED,
    };
  }
}
