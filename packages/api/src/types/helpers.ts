import { Lang } from "@workspace/i18n";

type SharedProps = {
  headers?: Record<string, string>;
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
};
