import React from "react";
import { NexonChargingVisual } from "../pages/public/NexonChargingVisual";
import { HomeStory } from "../pages/public/storytelling/StoryPages";
import "../pages/public/NexonChargerRepair.css";
import {
  StoryImage,
  storyAssets,
} from "../pages/public/storytelling/StoryImage";
import "../pages/public/PublicPage.css";
import "../pages/public/storytelling/StoryPages.css";
export default {
  title: "Patterns/Visual Storytelling",
  parameters: {
    docs: {
      description: {
        component:
          "Local responsive imagery with intrinsic geometry and per-asset provenance. Conceptual scenes do not depict actual RushX repairs. The Nexon story uses owner-selected Tata Motors imagery with a separate RushX logo and illustrative cable animation; see the asset review manifest.",
      },
    },
  },
};
export const Scene = {
  args: {
    asset: "pcb",
    caption: "Fictional electronics rework concept, not a repair instruction.",
  },
  argTypes: { asset: { control: "select", options: Object.keys(storyAssets).filter(id => id !== "nexon") } },
  render: (args) => (
    <div className="rx-public" style={{ maxWidth: 640, padding: 16 }}>
      <StoryImage {...args} />
    </div>
  ),
};

export const NexonChargingHero = {
  parameters: {
    docs: { description: { story: "Original Tata Motors charging image with canonical RushX logo. Decorative cable motion is pausable, stops offscreen/in hidden tabs and is static with reduced motion. No live charge or repair status is implied." } },
  },
  render: () => <div className="rx-public"><NexonChargingVisual /></div>,
};

export const RepairHomepage = {
  render: () => (
    <div className="rx-public">
      <HomeStory />
    </div>
  ),
};
