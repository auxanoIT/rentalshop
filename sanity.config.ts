import { schemaTypes } from "./src/sanity/schemas";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

const sanityConfig = defineConfig({
  name: "default",
  title: "ITShop Equipment Leasing",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "replace-project-id",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  basePath: "/studio",
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes
  }
});

export default sanityConfig;
