"use client";
import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";

export const useGetTopicById = (id: string) => {
  const { lang } = useI18n();
  return useQuery<Topic>({
    queryKey: ["topic", id],
    queryFn: async () => {
      const url = `${BASE_BACKEND_API}${BackendEndpoints.GET_TOPIC_BY_ID.replace("{id}", id)}`;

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

      const data = await response.json();
      return data.data as Topic;
    },
  });
};
