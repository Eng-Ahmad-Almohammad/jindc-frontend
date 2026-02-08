"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useMemo } from "react";
import type { CreateEventPayload } from "@workspace/types";
import {
  useCreateEvent,
  useDeleteEvent,
  useUpdateEvent,
} from "@workspace/ui";

/**
 * Provides event mutations and query client for the admin calendar.
 * Used by the main calendar component and passed to useEventHelper.
 */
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
  const { mutateAsync: deleteEventAction } = useDeleteEvent({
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

  const deleteEventMutation = useCallback(
    async (id: string) => {
      const response = await deleteEventAction({ id });
      return {
        success: response?.success ?? false,
        message: response?.message,
      };
    },
    [deleteEventAction],
  );

  return {
    queryClient,
    createEventMutation,
    updateEventMutation,
    deleteEventMutation,
    handleUpdateEvent,
  };
}
