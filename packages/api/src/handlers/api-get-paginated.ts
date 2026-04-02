import {
  ApiClientProps,
  CustomPaginatedResponse,
  refineRequest,
  refreshAccessToken,
  responseInterceptor,
} from "@workspace/api";
import { getLocales } from "@workspace/i18n";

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

    if (response?.status > 399) {
      console.error("Error at apiGetPaginated: ", response);
    }

    if (response?.status === 401) {
      const tokens = await refreshAccessToken(props);

      if (tokens) {
        return await apiGetPaginated<ResType>({
          ...props,
          accessToken: tokens.newAccessToken,
          refreshToken: tokens.newRefreshToken,
        });
      } else {
        return {
          data: [],
          success: false,
          message: locale.toasts.ERROR_OCCURRED,
          count: 0,
          next: null,
          pagesCount: 0,
          previous: null,
        };
      }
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

    return { ...refinedResponse } as CustomPaginatedResponse<ResType>;
  } catch (error) {
    const locale = getLocales(props.lang);
    console.error("Error at apiGetPaginated: ", error);

    return {
      data: [],
      success: false,
      message: locale.toasts.ERROR_OCCURRED,
      count: 0,
      pagesCount: 0,
      next: null,
      previous: null,
    };
  }
}
