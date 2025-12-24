"use server";

import {
  ApiClientProps,
  CustomResponse,
  refineRequest,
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
    console.error(error);

    return {
      data: null,
      success: false,
      message: "ERROR_OCCURRED",
    };
  }
}
