await Bun.$`rm -rf ./dist`;

const result = await Bun.build({
  entrypoints: ["./src/index.html"],
  outdir: "./dist",
  target: "browser",
  minify: true,
  sourcemap: "external",
  define: {
    "process.env.NODE_ENV": '"production"',
  },
});

if (!result.success) {
  console.error(result.logs);
  process.exit(1);
}

const htmlPath = "./dist/index.html";
const html = await Bun.file(htmlPath).text();

const updatedHtml = html.replace(
  "</head>",
  '<link rel="stylesheet" href="/index.css" /></head>',
);

await Bun.write(htmlPath, updatedHtml);

console.log("Production build completed!");
