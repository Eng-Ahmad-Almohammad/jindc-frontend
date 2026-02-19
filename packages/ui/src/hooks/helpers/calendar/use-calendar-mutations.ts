"use client";

import { useQueryClient } from "@tanstack/react-query";
import type { CreateEventPayload } from "@workspace/types";
import { useCalendarContext } from "@workspace/ui";
import { useCallback, useMemo } from "react";

export function useCalendarMutations() {
  const { updateEvent } = useCalendarContext();

  const queryClientInstance = useQueryClient();
  const queryClient = useMemo(
    () => ({
      invalidateQueries: (options: { queryKey: string[] }) =>
        queryClientInstance.invalidateQueries({ queryKey: options.queryKey }),
      refetchQueries: (options: { queryKey: string[] }) =>
        queryClientInstance.refetchQueries({ queryKey: options.queryKey }),
    }),
    [queryClientInstance],
  );

  const handleUpdateEvent = useCallback(
    async (id: string, payload: Partial<CreateEventPayload>) => {
      const response = await updateEvent?.mutateAsync({ id, data: payload });
      return {
        success: response?.success ?? false,
        message: response?.message,
      };
    },
    [updateEvent],
  );

  return {
    queryClient,
    updateEvent,
    handleUpdateEvent,
  };
}
