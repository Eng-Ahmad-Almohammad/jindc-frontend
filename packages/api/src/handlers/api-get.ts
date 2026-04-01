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
    const responseType = props.responseType;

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

    const contentTypeHeader = response?.headers.get("content-type") ?? "";
    const isJsonResponse =
      contentTypeHeader.includes("application/json") ||
      contentTypeHeader.includes("+json");
    const shouldParseAsJson =
      responseType === "json" || (!responseType && isJsonResponse);

    if (shouldParseAsJson) {
      const parsedResponse = await response?.json();

      return await responseInterceptor<ResType, null>({
        response: parsedResponse,
        request: {
          withToast: false,
          ...props,
        },
        locale,
      });
    }

    // Non-JSON endpoints (e.g. CSV exports) - return raw text.
    const textResponse = await response?.text();

    if (response?.ok) {
      return {
        data: textResponse as ResType,
        success: true,
      };
    }

    return {
      data: null,
      success: false,
      message: locale.toasts.ERROR_OCCURRED,
    };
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
