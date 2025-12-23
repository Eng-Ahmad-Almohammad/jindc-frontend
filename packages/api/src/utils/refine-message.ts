import { CustomResponse } from "@workspace/api";
import { Locale } from "@workspace/i18n";

export async function refineMessage<ReturnType>({
  response,
  locale,
}: {
  response: ReturnType | Response;
  locale: Locale;
}): Promise<ReturnType> {
  const messages = locale.toasts;

  const messageKey = (response as CustomResponse<null>)
    ?.message as keyof typeof messages;

  const refinedMessage = messages[messageKey];

  const altMessage = (response as CustomResponse<null>)?.success
    ? messages.SUCCEEDED
    : messages.ERROR_OCCURRED;

  return {
    ...response,
    message: refinedMessage || altMessage,
  } as ReturnType;
}
