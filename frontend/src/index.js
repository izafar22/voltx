import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "@/index.css";
import App from "@/App";
import { publicBootstrap } from "./lib/publicBootstrap";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    },
  },
});

const container = document.getElementById("root");
const bootstrap = publicBootstrap(window.location.pathname, container.getAttribute("data-public-rendered"));
const app = (
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App initialTheme={bootstrap.initialTheme} />
    </QueryClientProvider>
  </React.StrictMode>
);
if (bootstrap.hydrate) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
