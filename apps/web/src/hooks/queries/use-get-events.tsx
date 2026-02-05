"use client";

import { BASE_BACKEND_API } from "@/constants/urls";
import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Event, RecurrenceValue } from "@workspace/types";

export type GetEventsParams = {
  from_date?: string; // ISO DateTime string
  to_date?: string; // ISO DateTime string
  topic?: string; // Topic ID (ULID)
  section?: string; // Section ID (ULID)
  recurrence?: RecurrenceValue;
  limit?: number;
  offset?: number;
};

export function useGetEvents(params?: GetEventsParams) {
  const { lang } = useI18n();

  return useQuery<CustomPaginatedResponse<Event>>({
    queryKey: ["GetEvents", params],
    queryFn: async () => {
      try {
        // Build query parameters
        const queryParams = new URLSearchParams();
        if (params?.from_date) {
          queryParams.append("from_date", params.from_date);
        }
        if (params?.to_date) {
          queryParams.append("to_date", params.to_date);
        }
        if (params?.topic) {
          queryParams.append("topic", params.topic);
        }
        if (params?.section) {
          queryParams.append("section", params.section);
        }
        if (params?.recurrence) {
          queryParams.append("recurrence", params.recurrence);
        }
        if (params?.limit) {
          queryParams.append("limit", params.limit.toString());
        }
        if (params?.offset) {
          queryParams.append("offset", params.offset.toString());
        }

        const url = `${BASE_BACKEND_API}/api/v1${BackendEndpoints.GET_EVENTS}${
          queryParams.toString() ? `?${queryParams.toString()}` : ""
        }`;

        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Accept-Language": lang,
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const rawData = await response.json();

        // API returns: { success: true, data: { count, next, previous, results: [...] } }
        // Transform to CustomPaginatedResponse structure
        // CustomPaginatedResponse extends CustomResponse<Event[]>, so data should be Event[]
        if (rawData?.success && rawData?.data) {
          const paginatedData = rawData.data as {
            count: number;
            next: string | null;
            previous: string | null;
            results: Event[];
          };

          return {
            success: true,
            data: paginatedData.results || [],
            count: paginatedData.count || 0,
            next: paginatedData.next ? 1 : null, // URL-based pagination - convert to number if needed
            previous: paginatedData.previous ? 1 : null,
            pagesCount: null,
          };
        }

        // Fallback for empty or error responses
        return {
          success: rawData?.success || false,
          data: [],
          count: 0,
          next: null,
          previous: null,
          pagesCount: null,
        };
      } catch (error) {
        console.error("Error fetching events:", error);
        return {
          success: false,
          data: [],
          count: 0,
          next: null,
          previous: null,
          pagesCount: null,
        };
      }
    },
  });
}
