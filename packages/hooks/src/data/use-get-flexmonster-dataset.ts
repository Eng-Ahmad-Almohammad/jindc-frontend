import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";

export function useGetFlexmonsterDataset({
  BASE_BACKEND_API,
  datasetId,
}: {
  BASE_BACKEND_API: string;
  datasetId: string;
}) {
  const { lang } = useI18n();

  return useQuery<
    CustomResponse<{
      [columnName: string]: unknown;
    }>
  >({
    queryKey: ["GetFlexmonsterDataset", datasetId],
    queryFn: async () => {
      const response = await apiGet<{
        [columnName: string]: unknown;
      }>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_FLEXMONSTER_DATASET,
        lang,
        endpointReplacements: {
          DATASET_ID: datasetId,
        },
      });

      return response;
    },
  });
}
export function useGetDataset({
  BASE_BACKEND_API,
  datasetId,
}: {
  BASE_BACKEND_API: string;
  datasetId: string;
}) {
  const { lang } = useI18n();

  return useQuery<
    CustomResponse<{
      [columnName: string]: unknown;
    }>
  >({
    queryKey: ["GetFlexmonsterDataset", datasetId],
    queryFn: async () => {
      const response = await apiGet<{
        [columnName: string]: unknown;
      }>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_DATASET,
        lang,
        endpointReplacements: {
          DATASET_ID: datasetId,
        },
      });

      return response;
    },
  });
}
