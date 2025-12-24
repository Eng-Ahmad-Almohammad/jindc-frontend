import {
  ApiClientProps,
  CustomResponse,
  refineBody,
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

    const response = await fetch(refinedUrl, {
      method: "PATCH",
      headers: refinedHeaders,
      cache,
      // next,
      body: await refineBody<ReqType>({ body }),
    });

    const parsedResponse = await response?.json();

    return await responseInterceptor<ResType, ReqType>({
      response: parsedResponse,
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
