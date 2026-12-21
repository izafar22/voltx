import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { PublicProof, newProofClient } from "./view";
import { publicPageMeta, publicPageRobots } from "../../src/pages/public/metadata";
export function render(path = "/services") {
  if (!Object.hasOwn(publicPageMeta, path)) throw new Error("Not a public proof route");
  const [title, description] = publicPageMeta[path];
  return { markup: renderToString(<PublicProof queryClient={newProofClient()} Router={StaticRouter} location={path} />),
    title: title.startsWith("RushX ") ? title : `${title} | RushX`, description, robots: publicPageRobots[path] };
}
export const paths = Object.keys(publicPageMeta);
