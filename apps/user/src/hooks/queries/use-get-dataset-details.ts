import { apiGet } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { DatasetDetails } from "@workspace/types";

export function useGetDatasetDetails({
  BASE_BACKEND_API,
  datasetId,
}: {
  BASE_BACKEND_API: string;
  datasetId?: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<DatasetDetails>>({
    queryKey: ["GetDatasetDetails", datasetId],
    queryFn: async () => {
      const details = await apiGet<DatasetDetails>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_DATASET_DETAILS?.replace(
          "DATASET_ID",
          datasetId || "",
        ),
        lang,
      });

      return details;
    },
  });
}
