import { ApiClientProps } from "@workspace/api";

export async function refineBody<ReqType>({
  body,
  isFormData = false,
}: {
  body: ApiClientProps<ReqType>["body"];
  isFormData?: boolean;
}): Promise<string | FormData | undefined> {
  try {
    if (!body) return undefined;

    if (isFormData) {
      return body as unknown as FormData;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const refinedBody: Record<string, any> = {};

    Object.entries(body)?.forEach(([key, value]) => {
      if (
        key &&
        (value ||
          value === "" ||
          value === false ||
          value === 0 ||
          value === null)
      )
        refinedBody[key] = value;
    });

    return JSON.stringify(refinedBody);
  } catch (error) {
    console.error(error);
    return "";
  }
}
