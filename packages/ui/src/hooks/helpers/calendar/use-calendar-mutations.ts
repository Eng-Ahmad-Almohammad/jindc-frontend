"use client";

import { useQueryClient } from "@tanstack/react-query";
import type { CreateEventPayload } from "@workspace/types";
import { useCreateEvent, useUpdateEvent } from "@workspace/ui";
import { useCallback, useMemo } from "react";

export function useCalendarMutations({
  baseBackendApi,
}: {
  baseBackendApi: string;
}) {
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

  const { mutateAsync: createEventMutation } = useCreateEvent({
    BASE_BACKEND_API: baseBackendApi,
  });
  const { mutateAsync: updateEventMutation } = useUpdateEvent({
    BASE_BACKEND_API: baseBackendApi,
  });

  const handleUpdateEvent = useCallback(
    async (id: string, payload: Partial<CreateEventPayload>) => {
      const response = await updateEventMutation({ id, data: payload });
      return {
        success: response?.success ?? false,
        message: response?.message,
      };
    },
    [updateEventMutation],
  );

  return {
    queryClient,
    createEventMutation,
    updateEventMutation,
    handleUpdateEvent,
  };
}
