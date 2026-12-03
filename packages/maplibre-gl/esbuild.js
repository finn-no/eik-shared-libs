import { build } from "../../esbuild.js";

await build({
  entryPoints: [new URL(import.meta.resolve("maplibre-gl")).pathname],
  outfile: "./dist/index.js",
});

// MapLibre loads its worker from a sibling file
// (new URL("./maplibre-gl-worker.mjs", import.meta.url)), so it must be
// published next to index.js under exactly this name.
await build({
  entryPoints: [
    new URL(import.meta.resolve("maplibre-gl/dist/maplibre-gl-worker.mjs"))
      .pathname,
  ],
  outfile: "./dist/maplibre-gl-worker.mjs",
});
