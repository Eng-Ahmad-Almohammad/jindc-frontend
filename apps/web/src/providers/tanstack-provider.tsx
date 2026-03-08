"use client";

import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { registerSessionActivity } from "@workspace/hooks";
import React, { ReactNode, useState } from "react";

export const TanStackProvider = ({ children }: { children: ReactNode }) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
          onSuccess: () => {
            registerSessionActivity({});
          },
          onError: () => {
            registerSessionActivity({});
          },
        }),
        mutationCache: new MutationCache({
          onSuccess: () => {
            registerSessionActivity({});
          },
          onError: (error) => {
            registerSessionActivity({});
            console.error("Error at TanStackProvider: ", error);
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
