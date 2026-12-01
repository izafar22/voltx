import React from "react";
import { ServicesStory } from "../../src/pages/public/storytelling/StoryPages";
// Local proof deliberately excludes auth providers and global application chrome.
export function ServicesProof() {
  return <div className="rx-public"><main id="public-main"><ServicesStory /></main></div>;
}
