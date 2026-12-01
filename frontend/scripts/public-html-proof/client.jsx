import React, { useEffect } from "react";
import { hydrateRoot, createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import App from "../../src/App";
import { newProofClient } from "./view";
import { publicPageMeta } from "../../src/pages/public/metadata";
const root = document.getElementById("root");
const rendered = root?.dataset.publicProof;
if (rendered && (!Object.hasOwn(publicPageMeta, location.pathname) || rendered !== location.pathname)) {
  throw new Error("Public HTML proof route mismatch");
}
const queryClient = newProofClient();
function IntegratedProof() {
  useEffect(() => { root.dataset.proofHydrated = rendered ? "true" : "client-only"; }, []);
  return <QueryClientProvider client={queryClient}><App initialTheme={rendered ? "light" : undefined} /></QueryClientProvider>;
}
if (rendered) hydrateRoot(root, <IntegratedProof />, {
  onRecoverableError(error) { console.error("Public HTML proof hydration:", error); root.dataset.hydrationError = "true"; },
});
else createRoot(root).render(<IntegratedProof />);
