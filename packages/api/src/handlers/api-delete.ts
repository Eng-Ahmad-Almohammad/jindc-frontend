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
      const tokens = await refreshAccessToken({
        baseUrl: props.baseUrl,
      });

      if (tokens) {
        return await apiDelete<ResType>(props);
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
