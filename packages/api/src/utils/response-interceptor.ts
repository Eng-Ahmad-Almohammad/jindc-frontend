export async function responseInterceptor<ResType>(
  response: ResType,
): Promise<ResType> {
  try {
    return response;
  } catch (error) {
    console.error(error);

    return {
      message: "ERROR_OCCURRED",
      payload: null,
      status: 500,
    } as ResType;
  }
}
