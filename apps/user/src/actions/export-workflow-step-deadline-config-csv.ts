"use server";

import { getAuthProps } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import {
  ApiClientProps,
  refineRequest,
  refreshAccessToken,
} from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { getLocales } from "@workspace/i18n";

type ExportResult =
  | {
      success: true;
      data: string;
      filename: string;
    }
  | {
      success: false;
      message: string;
    };

/**
 * Downloads step-deadline config as CSV from the backend export endpoint.
 * Returns base64 file bytes for the client to save as a file.
 */
export async function exportWorkflowStepDeadlineConfigCsv({
  lang,
}: {
  lang: string;
}): Promise<ExportResult> {
  const locale = getLocales(lang);
  const authProps = await getAuthProps();

  const baseProps: ApiClientProps<null> = {
    baseUrl: BASE_BACKEND_API,
    endpoint: BackendEndpoints.EXPORT_WORKFLOW_STEP_DEADLINE_CONFIG_CSV,
    lang,
    ...authProps,
  };

  async function fetchCsv(
    props: ApiClientProps<null>,
  ): Promise<Response> {
    const { refinedUrl, refinedHeaders } = await refineRequest(props);
    const headers = {
      ...refinedHeaders,
      Accept: "text/csv, application/csv, */*",
    };
    return fetch(refinedUrl, { method: "GET", headers });
  }

  let response = await fetchCsv(baseProps);

  if (response.status === 401) {
    const tokens = await refreshAccessToken(baseProps);
    if (tokens) {
      response = await fetchCsv({
        ...baseProps,
        accessToken: tokens.newAccessToken,
        refreshToken: tokens.newRefreshToken,
      });
    } else {
      await baseProps.clearSession?.();
      return {
        success: false,
        message: locale.toasts.ERROR_OCCURRED,
      };
    }
  }

  if (response.status === 401) {
    await baseProps.clearSession?.();
    return {
      success: false,
      message: locale.toasts.ERROR_OCCURRED,
    };
  }

  if (!response.ok) {
    return {
      success: false,
      message: locale.toasts.ERROR_OCCURRED,
    };
  }

  const arrayBuffer = await response.arrayBuffer();
  const base64 = Buffer.from(arrayBuffer).toString("base64");

  const contentDisposition = response.headers.get("Content-Disposition");
  let filename = "step-deadline-config.csv";
  if (contentDisposition) {
    const match = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(
      contentDisposition,
    );
    if (match?.[1]) {
      filename = match[1].replace(/['"]/g, "").trim();
    }
  }

  return {
    success: true,
    data: base64,
    filename,
  };
}
