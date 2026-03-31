import { Lang } from "@workspace/i18n";

export type OnTokensRefreshed = (params: {
  accessToken: string;
  refreshToken: string;
}) => Promise<void>;

type SharedProps = {
  headers?: Record<string, string>;
  /** Called when tokens are refreshed after 401; use app cookie setter here. */
  onTokensRefreshed?: OnTokensRefreshed;
  accessToken?: string;
  refreshToken?: string;
  clearSession?: () => Promise<void>;
};

export type QueryParams = Record<string, string | number | boolean | undefined>;

export type ApiClientProps<ReqType> = SharedProps & {
  lang: string | Lang;
  baseUrl: string;
  withAuth?: boolean;
  endpoint: string;
  endpointReplacements?: Record<string, string | number>;
  params?: QueryParams;
  cacheTime?: number;
  cacheTags?: string[];
  body?: ReqType;
  withToast?: boolean;
  isFormData?: boolean;
  /**
   * Response parsing mode. Defaults to "json" for backward compatibility.
   * Use "text" for endpoints like CSV exports.
   */
  responseType?: "json" | "text";
};
