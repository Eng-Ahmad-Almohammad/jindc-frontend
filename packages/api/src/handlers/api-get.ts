"use server";

import {
  ApiClientProps,
  CustomResponse,
  refineRequest,
  refreshAccessToken,
  responseInterceptor,
} from "@workspace/api";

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

    if (response?.status && response?.status === 401) {
      const tokens = await refreshAccessToken(props);

      if (tokens) {
        return await apiGet<ResType>({
          ...props,
          accessToken: tokens.newAccessToken,
          refreshToken: tokens.newRefreshToken,
        });
      } else {
        return {
          data: null,
          success: false,
          message: "ERROR_OCCURRED",
        };
      }
    }

    const parsedResponse = await response?.json();

    return await responseInterceptor<ResType, null>({
      response: parsedResponse,
      request: {
        withToast: false,
        ...props,
      },
      locale,
    });
  } catch (error) {
    console.error("Error at apiGet: ", error);
    return {
      data: null,
      success: false,
      message: "ERROR_OCCURRED",
    };
  }
}
