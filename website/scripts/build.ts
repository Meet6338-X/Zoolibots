const result = await Bun.build({
  entrypoints: ["src/main.js"],
  outdir: "dist",
  minify: true,
  format: "iife",
  target: "browser",
});

if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

await Bun.write("dist/index.html", Bun.file("index.html"));
console.log("built dist/");
