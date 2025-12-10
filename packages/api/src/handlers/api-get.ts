/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  ApiClientProps,
  CustomResponse,
  refineMessage,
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

    const response = (
      await fetch(refinedUrl, {
        method: "GET",
        headers: refinedHeaders,
        cache,
        //   next,
      }).then(async (res) => {
        const parsed = await res?.json();
        return parsed;
      })
    ).catch((error: any) => {
      console.error(error);
    }) as CustomResponse<ResType>;

    return await refineMessage<CustomResponse<ResType>>({
      response: await responseInterceptor<CustomResponse<ResType>>(response),
      locale,
    });
  } catch (error) {
    console.error(error);

    return {
      payload: null,
      status: 500,
      message: "ERROR_OCCURRED",
    };
  }
}
