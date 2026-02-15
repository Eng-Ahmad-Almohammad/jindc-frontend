"use client";

import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import React, { ReactNode, useState } from "react";

async function handleSessionExpired(error: unknown) {
  console.error("Error at TanStackProvider: ", error);
}

export const TanStackProvider = ({ children }: { children: ReactNode }) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
          onError: handleSessionExpired,
          onSettled: (_data, error) => {
            if (error) handleSessionExpired(error);
          },
        }),
        mutationCache: new MutationCache({
          onError: handleSessionExpired,
          onSettled: (_data, error) => {
            if (error) handleSessionExpired(error);
          },
        }),
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5, // 5 minutes
            gcTime: 1000 * 60 * 10, // 10 minutes
            retry: (failureCount, error) => {
              console.error("Error at TanStackProvider: ", error);
              return failureCount < 3;
            },
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools
        initialIsOpen={false}
        position="right"
        buttonPosition="bottom-right"
      />
    </QueryClientProvider>
  );
};
