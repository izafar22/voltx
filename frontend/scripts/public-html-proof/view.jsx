import React from "react";
import { Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PublicPage from "../../src/pages/public/PublicPage";
import { publicPageMeta } from "../../src/pages/public/metadata";
import { AppFrame } from "../../src/components/AppFrame";

export function PublicProof({ queryClient, Router, location }) {
  return <QueryClientProvider client={queryClient}>
    <AppFrame initialTheme="light" Router={Router} routerProps={{location}}><Routes>
      {Object.keys(publicPageMeta).map(path => <Route key={path} path={path} element={<PublicPage />} />)}
    </Routes></AppFrame>
  </QueryClientProvider>;
}
export const newProofClient = () => new QueryClient({ defaultOptions: { queries: { retry: false } } });
