import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const tailwind = require("bun-plugin-tailwind");

const result = await Bun.build({
  entrypoints: ["./src/index.html"],
  outdir: "./dist",
  target: "browser",
  minify: true,
  sourcemap: "external",
  define: {
    "process.env.NODE_ENV": '"production"',
  },
  plugins: [tailwind],
});

if (!result.success) {
  console.error("Build failed:", result.logs);
  process.exit(1);
}

console.log("Production build completed successfully!");
