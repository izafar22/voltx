import React, { useEffect } from "react";
import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ServicesProof } from "./view";
const root = document.getElementById("root");
// This bundle is served only by the isolated local proof, never the app build.
if (location.pathname !== "/services" || root?.dataset.publicProof !== "services") {
  throw new Error("Public HTML proof route mismatch");
}
function HydratedServices() {
  useEffect(() => { root.dataset.proofHydrated = "true"; }, []);
  return <ServicesProof />;
}
hydrateRoot(root, <BrowserRouter><HydratedServices /></BrowserRouter>, {
  onRecoverableError(error) { console.error("Public HTML proof hydration:", error); root.dataset.hydrationError = "true"; },
});
