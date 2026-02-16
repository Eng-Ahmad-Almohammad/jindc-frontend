import {
  ApiClientProps,
  CustomResponse,
  refineRequest,
  refreshAccessToken,
  responseInterceptor,
} from "@workspace/api";

export async function apiDelete<ResType>(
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
      method: "DELETE",
      headers: refinedHeaders,
      cache,
      //   next,
    });

    if (!response?.status || response?.status === 401) {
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
          message: "ERROR_OCCURRED",
        };
      }
    }

    return await responseInterceptor<ResType, null>({
      response: response?.ok ? { success: true } : { success: false },
      request: props,
      locale,
    });
  } catch (error) {
    console.error("Error at apiDelete: ", error);

    return {
      data: null,
      success: false,
      message: "ERROR_OCCURRED",
    };
  }
}
