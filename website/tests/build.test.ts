import { expect, test } from "bun:test";

test("dist/index.html loads the bundled script and no CDN", async () => {
  const html = await Bun.file("dist/index.html").text();
  expect(html).not.toContain("unpkg.com");
  expect(html).not.toContain("importmap");
  expect(html).toContain('src="./main.js"');
});

test("dist/main.js is the bundled scene", async () => {
  expect(await Bun.file("dist/main.js").exists()).toBe(true);
});
