"use client";

import { BASE_BACKEND_API } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { BackendEndpoints } from "@workspace/constants";
import { useI18n } from "@workspace/i18n";
import { Topic } from "@workspace/types";


export const useGetTopicsTree = () => {
  const { lang } = useI18n();

  return useQuery<Topic[]>({
    queryKey: ["topics-tree", lang],
    queryFn: async () => {
      try {
        const url = `${BASE_BACKEND_API}/api/v1${BackendEndpoints.GET_TOPICS_TREE}`;
        console.log("Fetching from URL:", url);
        console.log("BASE_BACKEND_API:", BASE_BACKEND_API);

        // Fetch directly from the API
        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Accept-Language": lang,
          },
        });

        console.log("Response status:", response.status);
        console.log("Response OK:", response.ok);

        // Check if response is OK
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const rawData = await response.json();
        console.log("Raw API response:", rawData);
console.log('rawData',rawData.data)

        // Extract topics from the new API response structure
        // The API now returns: { success: true, data: [...] }
        let topics: Topic[] = [];

        if (rawData?.data && Array.isArray(rawData.data)) {
          topics = rawData?.data;
        } else if (Array.isArray(rawData)) {
          // Fallback: if response is directly an array
          topics = rawData;
        }

        console.log("Extracted topics tree:", topics);

        // Transform API response to Topic format and return directly
        
        return topics;
      } catch (error) {
        console.error("Error fetching topics tree:", error);
        // Return empty array on error instead of throwing
        return [];
      }
    },
  });
};
