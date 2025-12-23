"use client";

import { useQuery } from "@tanstack/react-query";
import { CustomPaginatedResponse } from "@workspace/api";
import { Topic } from "@workspace/types";

export const useGetMainTopics = () => {
  return useQuery<CustomPaginatedResponse<Topic>>({
    queryKey: ["GetMainTopics"],
    queryFn: async () => {
      return {
        data: [],
      } as unknown as CustomPaginatedResponse<Topic>;
    },
  });
};
