"use client";

import { queryClient } from "@/lib/utils";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { PropsWithChildren, useSyncExternalStore } from "react";
import GetTokenWrapper from "./GetTokenWrapper";

const emptySubscribe = () => () => {};

function QueryClientWrapper({
  children,
  refreshToken,
  accessToken = "",
}: PropsWithChildren<{
  refreshToken: string | "";
  accessToken?: string;
}>) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  return (
    <QueryClientProvider client={queryClient}>
      <GetTokenWrapper refreshToken={refreshToken} accessToken={accessToken}>
        <div
          id="admin-main-content"
          className="my-0 mx-auto max-w-screen-sm bg-slate-50 min-h-screen"
        >
          {mounted ? (
            children
          ) : (
            <div
              aria-label="Memuat halaman"
              role="status"
              className="m-4 h-48 animate-pulse rounded-2xl bg-slate-100"
            />
          )}
        </div>
      </GetTokenWrapper>
      <ReactQueryDevtools
        initialIsOpen={false}
        position="left"
        buttonPosition="relative"
      />
    </QueryClientProvider>
  );
}

export default QueryClientWrapper;
