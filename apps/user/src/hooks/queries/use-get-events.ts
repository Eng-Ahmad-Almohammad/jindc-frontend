import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Event, RecurrenceValue } from "@workspace/types";

export type GetEventsAdminParams = {
  from_date?: string; // ISO DateTime string
  to_date?: string; // ISO DateTime string
  search?: string;
  topic?: string; // Topic ID
  section?: string; // Section ID
  recurrence?: RecurrenceValue;
  limit?: number;
  offset?: number;
};

export function useGetEventsAdmin(params?: GetEventsAdminParams) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<Event[]>>({
    queryKey: ["GetEventsAdmin", params],
    queryFn: async () => {
      const response = await apiGet<Event[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_EVENTS_ADMIN,
        lang,
        params: params
          ? {
              ...(params.from_date && { from_date: params.from_date }),
              ...(params.to_date && { to_date: params.to_date }),
              ...(params.search && { search: params.search }),
              ...(params.topic && { topic: params.topic }),
              ...(params.section && { section: params.section }),
              ...(params.recurrence && { recurrence: params.recurrence }),
              ...(params.limit && { limit: params.limit.toString() }),
              ...(params.offset && { offset: params.offset.toString() }),
            }
          : undefined,
      });
      return response;
    },
  });
}
