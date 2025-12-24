import {
  ApiClientProps,
  CustomResponse,
  refineRequest,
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

    return await responseInterceptor<ResType, null>({
      response: response?.ok ? { success: true } : { success: false },
      request: props,
      locale,
    });
  } catch (error) {
    console.error(error);
    return {
      data: null,
      success: false,
      message: "ERROR_OCCURRED",
    };
  }
}
