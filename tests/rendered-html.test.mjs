import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the completed portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Guozhi.*Sam.*Chen.*IT Support.*Website Maintenance.*Business Operations/i);
  assert.match(html, /IT support\./i);
  assert.match(html, /Full-time · Start date by arrangement/i);
  assert.match(html, /Forklift Driver \/ Storeperson/i);
  assert.match(html, /Caring Caller volunteer/i);
  assert.match(html, /Personal portfolio website/i);
  assert.match(html, /TripleTalk multilingual learning prototype/i);
  assert.doesNotMatch(html, /Immediate · Full-time|33GO responsive web interface|Lucror Foreign Exchange/i);
  assert.match(html, /Projects with systems behind them\./i);
  assert.match(html, /Responsive.*MVVM.*SPA.*AJAX/is);
  assert.match(html, /Postgraduate Diploma in Computing/i);
  assert.doesNotMatch(html, /codex-preview|Building your site|react-loading-skeleton/i);
  assert.doesNotMatch(html, /鈥|銉|锛|�/);
});

test("keeps model, view-model, view, and AJAX endpoint separate", async () => {
  const [model, viewModel, view, api] = await Promise.all([
    readFile(new URL("../app/model/portfolio.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/view-model/usePortfolioViewModel.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/api/portfolio/route.ts", import.meta.url), "utf8"),
  ]);

  assert.match(model, /export const portfolioData/);
  assert.match(viewModel, /usePortfolioViewModel/);
  assert.match(viewModel, /fetch\("\/api\/portfolio"/);
  assert.match(view, /usePortfolioViewModel/);
  assert.match(api, /Response\.json\(portfolioData/);
});

test("includes responsive breakpoints and reduced-motion support", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(css, /@media \(max-width: 1080px\)/);
  assert.match(css, /@media \(max-width: 800px\)/);
  assert.match(css, /@media \(max-width: 520px\)/);
  assert.match(css, /prefers-reduced-motion: reduce/);
});
