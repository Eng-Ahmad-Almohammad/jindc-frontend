"use client";

import { useQuery } from "@tanstack/react-query";
import { CustomResponse, apiGet } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { CalendarEvent, GetEventsParams } from "@workspace/types";

export function useGetEvents({
  params = {},
  BASE_BACKEND_API,
  isPublic = true,
}: {
  params?: GetEventsParams;
  BASE_BACKEND_API: string;
  isPublic?: boolean;
}) {
  const { lang } = useI18n();

  return useQuery<CustomResponse<CalendarEvent[]>>({
    queryKey: ["GetEvents", ...Object.values(params)],
    queryFn: async () => {
      const response = await apiGet<CalendarEvent[]>({
        baseUrl: BASE_BACKEND_API,
        endpoint: isPublic
          ? BackendEndpoints.GET_EVENTS
          : BackendEndpoints.GET_EVENTS_ADMIN,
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
