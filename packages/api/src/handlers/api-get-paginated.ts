import {
  ApiClientProps,
  CustomPaginatedResponse,
  refineMessage,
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

    const parsedResponse =
      (await response?.json()) as CustomPaginatedResponse<ResType>;

    return await refineMessage<CustomPaginatedResponse<ResType>>({
      response:
        await responseInterceptor<CustomPaginatedResponse<ResType>>(
          parsedResponse,
        ),
      locale,
    });
  } catch (error) {
    console.error(error);

    return {
      payload: [],
      status: 500,
      message: "ERROR_OCCURRED",
      count: 0,
      pagesCount: 0,
      next: null,
      previous: null,
    };
  }
}
