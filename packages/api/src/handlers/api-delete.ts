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

    const parsedResponse = await response?.json();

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
          message: "ERROR_OCCURRED",
        };
      }
    }

    return await responseInterceptor<ResType, null>({
      response: parsedResponse,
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
