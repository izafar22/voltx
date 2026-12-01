import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { ServicesProof } from "./view";
import { publicPageMeta } from "../../src/pages/public/metadata";
export function render() {
  return { markup: renderToString(<StaticRouter location="/services"><ServicesProof /></StaticRouter>),
    title: `${publicPageMeta["/services"][0]} | RushX`, description: publicPageMeta["/services"][1] };
}
