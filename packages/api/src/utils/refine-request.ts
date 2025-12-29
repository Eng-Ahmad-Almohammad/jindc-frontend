/* eslint-disable prefer-const */
import { ApiClientProps, CacheProps } from "@workspace/api";
import { getLocales } from "@workspace/i18n";

export async function refineRequest({
  baseUrl,
  lang,
  headers,
  //   withAuth = true,
  endpointReplacements,
  endpoint,
  params,
  cacheTags,
  cacheTime,
}: Omit<ApiClientProps<null>, "body">) {
  const locale = getLocales(lang);

  let refinedHeaders: Record<string, string> = {
    "content-type": "application/json",
    // [PreservedKeys.ACCEPT_LANG]: lang,
    ...headers,
  };
  let refinedParams: Record<string, string> = {};
  let refinedEndpoint: string = endpoint;
  let refinedQueryString: string = "";
  let cacheProps: CacheProps = {};

  // TODO: Provide auth bearer token if needed
  //   if (withAuth) {
  //     const accessToken = await getCookieAction(PreservedKeys.ACCESS_TOKEN);

  //     if (accessToken)
  //       refinedHeaders = {
  //         ...refinedHeaders,
  //         Authorization: `Bearer ${accessToken?.value || ""}`,
  //       };
  //   }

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
