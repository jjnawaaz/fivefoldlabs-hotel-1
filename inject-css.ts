const htmlPath = "./dist/index.html";

const html = await Bun.file(htmlPath).text();

const updatedHtml = html.replace(
  "</head>",
  `
    <link rel="icon" type="image/svg+xml" href="/images/logo.svg" />
    <link rel="stylesheet" href="./index.css" />
  </head>`,
);

await Bun.write(htmlPath, updatedHtml);

console.log("CSS and favicon links injected successfully!");
