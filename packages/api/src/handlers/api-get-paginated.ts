import {
  ApiClientProps,
  CustomPaginatedResponse,
  refineRequest,
  responseInterceptor,
} from "@workspace/api";

export async function apiGetPaginated<ResType>(
  props: ApiClientProps<null>,
): Promise<CustomPaginatedResponse<ResType>> {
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

    const parsedResponse = await response?.json();

    const refinedResponse = await responseInterceptor<ResType, null>({
      response: parsedResponse,
      request: {
        withToast: false,
        ...props,
      },
      locale,
    });

    return { ...refinedResponse } as CustomPaginatedResponse<ResType>;
  } catch (error) {
    console.error(error);

    return {
      data: [],
      success: false,
      message: "ERROR_OCCURRED",
      count: 0,
      pagesCount: 0,
      next: null,
      previous: null,
    };
  }
}
