import {
  ApiClientProps,
  CustomResponse,
  refineMessage,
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

    const response = (await fetch(refinedUrl, {
      method: "DELETE",
      headers: refinedHeaders,
      cache,
      //   next,
    }).then(async (res) => await res.json())) as CustomResponse<ResType>;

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
