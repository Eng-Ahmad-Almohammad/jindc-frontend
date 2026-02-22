"use client";

import { apiGet } from "@/api";
import { BASE_BACKEND_API } from "@/constants";
import { useFilters } from "@js-empire/emperor-ui";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { CalendarEvent, GetEventsParams } from "@workspace/types";

export function useGetEvents() {
  const { lang } = useI18n();
  const { filters } = useFilters<GetEventsParams>();

  return useQuery<CustomResponse<CalendarEvent[]>>({
    queryKey: ["GetEvents", ...Object.values(filters || {})],
    queryFn: async () => {
      const response = await apiGet<CalendarEvent[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_EVENTS_ADMIN,
        lang,
        params: {
          ...filters,
        },
      });

      return response;
    },
  });
}
