import { ApiClientProps, CacheProps } from "@workspace/api";
import { PreservedKeys } from "@workspace/constants";
import { getLocales } from "@workspace/i18n";
import { getCookieAction } from "@workspace/utils";

export async function refineRequest({
  baseUrl,
  lang,
  headers,
  withAuth = true,
  endpointReplacements,
  endpoint,
  params,
  cacheTags,
  cacheTime,
  isFormData = false,
}: Omit<ApiClientProps<null>, "body">) {
  const locale = getLocales(lang);

  let refinedHeaders: Record<string, string> = {
    ...(!isFormData ? { "Content-Type": "application/json" } : {}),
    "Accept-Language": lang,
    ...headers,
  };
  let refinedParams: Record<string, string> = {};
  let refinedEndpoint: string = endpoint;
  let refinedQueryString: string = "";
  let cacheProps: CacheProps = {};

  // Check for access token from cookies and add it to Authorization header
  const accessToken = await getCookieAction(PreservedKeys.ACCESS_TOKEN);

  if (withAuth && accessToken?.value) {
    refinedHeaders = {
      ...refinedHeaders,
      Authorization: `Bearer ${accessToken.value}`,
    };
  }

  if (endpointReplacements)
    refinedEndpoint = Object.entries(endpointReplacements).reduce(
      (acc, [key, value]) => acc.replace(key, value?.toString()),
      refinedEndpoint || "",
    );

  if (params)
    Object.entries(params)?.forEach(([key, value]) => {
      if (
        !value &&
        typeof value !== "boolean" &&
        typeof value !== "number" &&
        typeof value !== "string"
      )
        return;

      refinedParams = { ...refinedParams, [key]: value?.toString() };
    });

  if (Object.keys(refinedParams).length > 0)
    refinedQueryString = new URLSearchParams(refinedParams).toString();

  if (refinedQueryString?.length > 0)
    refinedQueryString = `?${refinedQueryString}`;

  const refinedUrl = baseUrl + "/api/v1" + refinedEndpoint + refinedQueryString;

  if (cacheTime && cacheTime > 0)
    cacheProps = {
      cache: "force-cache",
      next: { revalidate: 60 * cacheTime, tags: cacheTags || [] },
    };

  return {
    refinedUrl,
    cacheProps,
    refinedHeaders,
    locale,
  };
}
