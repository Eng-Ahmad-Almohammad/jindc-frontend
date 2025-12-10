import {
  ApiClientProps,
  CustomResponse,
  refineBody,
  refineMessage,
  refineRequest,
  responseInterceptor,
} from "@workspace/api";

export async function apiPatch<ResType, ReqType>({
  body,
  ...props
}: ApiClientProps<ReqType>): Promise<CustomResponse<ResType>> {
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
      method: "PATCH",
      headers: refinedHeaders,
      cache,
      // next,
      body: await refineBody<ReqType>({ body }),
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
