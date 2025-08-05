"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";

interface ReactQueryProviderWrapperProps {
  children: ReactNode;
}

const queryClient = new QueryClient();

export function ReactQUeryProviderWrapper({
  children,
}: ReactQueryProviderWrapperProps) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
