import { ApiClientProps } from "@workspace/api";

export async function refineBody<ReqType>({
  body,
}: {
  body: ApiClientProps<ReqType>["body"];
}): Promise<string | undefined> {
  try {
    if (!body) return undefined;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const refinedBody: Record<string, any> = {};

    Object.entries(body)?.forEach(([key, value]) => {
      if (key && (value || value === "" || value === false || value === 0))
        refinedBody[key] = value;
    });

    return JSON.stringify(refinedBody);
  } catch (error) {
    console.error(error);
    return "";
  }
}
