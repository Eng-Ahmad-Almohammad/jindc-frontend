"use client";

import { apiGet } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { CustomResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { CalendarEvent, GetEventsParams } from "@workspace/types";

export function useGetEvents({
  params = {},
  BASE_BACKEND_API,
}: {
  params?: GetEventsParams;
  BASE_BACKEND_API: string;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<CalendarEvent[]>>({
    queryKey: ["GetEvents", ...Object.values(params)],
    queryFn: async () => {
      const response = await apiGet<CalendarEvent[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: BackendEndpoints.GET_EVENTS_ADMIN,
        lang,
        params: {
          ...(params?.from_date ? { from_date: params.from_date } : {}),
          ...(params?.to_date ? { to_date: params.to_date } : {}),
          ...(params?.search ? { search: params.search } : {}),
          ...(params?.topic ? { topic: params.topic } : {}),
          ...(params?.section ? { section: params.section } : {}),
          ...(params?.recurrence ? { recurrence: params.recurrence } : {}),
        },
      });

      return response;
    },
  });
}
