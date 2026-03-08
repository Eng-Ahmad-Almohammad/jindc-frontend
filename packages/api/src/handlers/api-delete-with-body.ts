import {
  ApiClientProps,
  CustomResponse,
  refineBody,
  refineRequest,
  refreshAccessToken,
  responseInterceptor,
} from "@workspace/api";

export async function apiDeleteWithBody<ResType, ReqType>({
  body,
  ...props
}: ApiClientProps<ReqType>): Promise<CustomResponse<ResType>> {
  try {
    const {
      refinedUrl,
      refinedHeaders,
      locale,
      cacheProps: { cache, next },
    } = await refineRequest(props);

    const refinedBody = await refineBody<ReqType>({
      body,
      isFormData: props.isFormData,
    });

    const response = await fetch(refinedUrl, {
      method: "DELETE",
      headers: refinedHeaders,
      cache,
      ...next,
      body: refinedBody,
    });

    if (response?.status === 401) {
      const tokens = await refreshAccessToken(props);

      if (tokens) {
        return await apiDeleteWithBody<ResType, ReqType>({
          ...props,
          body,
          accessToken: tokens.newAccessToken,
          refreshToken: tokens.newRefreshToken,
        });
      } else {
        return {
          data: null,
          success: false,
          message: "ERROR_OCCURRED",
        };
      }
    }

    const isSuccessStatus = response?.ok ?? false;
    let parsedResponse: CustomResponse<ResType>;

    try {
      const text = await response?.text();
      if (text?.trim()) {
        parsedResponse = JSON.parse(text) as CustomResponse<ResType>;
      } else {
        parsedResponse = {
          success: isSuccessStatus,
          data: null,
        };
      }
    } catch {
      parsedResponse = {
        success: isSuccessStatus,
        data: null,
      };
    }

    return await responseInterceptor<ResType, ReqType>({
      response: parsedResponse,
      request: props,
      locale,
    });
  } catch (error) {
    console.error("Error at apiDeleteWithBody: ", error);

    return {
      data: null,
      success: false,
      message: "ERROR_OCCURRED",
    };
  }
}

