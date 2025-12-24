import { ApiClientProps, CustomResponse } from "@workspace/api";
import { Locale } from "@workspace/i18n";

export async function responseInterceptor<ResType, ReqType>({
  response,
  locale,
}: {
  response: CustomResponse<ResType>;
  request: Partial<ApiClientProps<ReqType>>;
  locale: Locale;
}): Promise<CustomResponse<ResType>> {
  try {
    const messages = locale.toasts;

    const messageKey = response?.error?.errors?.[0]
      ?.code as keyof typeof messages;

    const refinedMessage =
      response?.error?.errors?.[0]?.detail || messages[messageKey];

    const altMessage = response?.success
      ? messages.SUCCEEDED
      : messages.ERROR_OCCURRED;

    return {
      ...response,
      message: refinedMessage || altMessage,
      data: response?.data || null,
      success: !!response?.success,
    };
  } catch (error) {
    console.error(error);

    return {
      message: "ERROR_OCCURRED",
      data: null,
      success: false,
    };
  }
}
