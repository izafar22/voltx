import React, { useEffect } from "react";
import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { PublicProof, newProofClient } from "./view";
import { publicPageMeta } from "../../src/pages/public/metadata";
const root = document.getElementById("root");
if (!Object.hasOwn(publicPageMeta, location.pathname) || root?.dataset.publicProof !== location.pathname) {
  throw new Error("Public HTML proof route mismatch");
}
const queryClient = newProofClient();
function HydratedPublicPage() {
  useEffect(() => { root.dataset.proofHydrated = "true"; }, []);
  return <PublicProof queryClient={queryClient} />;
}
hydrateRoot(root, <BrowserRouter><HydratedPublicPage /></BrowserRouter>, {
  onRecoverableError(error) { console.error("Public HTML proof hydration:", error); root.dataset.hydrationError = "true"; },
});
