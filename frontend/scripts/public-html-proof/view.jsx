import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PublicPage from "../../src/pages/public/PublicPage";
import { publicPageMeta } from "../../src/pages/public/metadata";
import { AuthProvider } from "../../src/context/AuthContext";
import { ThemeProvider } from "../../src/context/ThemeContext";
function OutsideProof() {
  const { pathname } = useLocation();
  return <p>Local proof destination: {pathname}. Booking and account screens are not included.</p>;
}
export function PublicProof({ queryClient }) {
  return <QueryClientProvider client={queryClient}>
    <ThemeProvider initialTheme="light"><AuthProvider><Routes>
      {Object.keys(publicPageMeta).map(path => <Route key={path} path={path} element={<PublicPage />} />)}
      <Route path="*" element={<OutsideProof />} />
    </Routes></AuthProvider></ThemeProvider>
  </QueryClientProvider>;
}
export const newProofClient = () => new QueryClient({ defaultOptions: { queries: { retry: false } } });
