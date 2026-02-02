import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Event } from "@workspace/types";

export function useGetEventsAdmin() {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Event[]>>({
    queryKey: ["GetEventsAdmin"],
    queryFn: async () => {
      const response = await apiGet<Event[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_EVENTS_ADMIN,
        lang,
      });
      return response;
    },
  });
}
