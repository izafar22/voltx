import { publicPageMeta } from "../pages/public/metadata";

// Fail closed if a pre-rendered document is served for the wrong route.
export function publicBootstrap(pathname, marker) {
  if (marker === null) return { hydrate: false };
  if (!Object.prototype.hasOwnProperty.call(publicPageMeta, pathname) || marker !== pathname) {
    throw new Error("Public HTML route does not match the document");
  }
  return { hydrate: true, initialTheme: "light" };
}
