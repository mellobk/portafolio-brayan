import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

test("Portfolio navigation", async (t) => {
  const vite = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    appType: "custom",
  });
  t.after(() => vite.close());
  const { App } = await vite.ssrLoadModule("/brayan-portfolio/App.tsx");
  for (const en of [false, true]) {
    await t.test(en ? "English" : "Español", () => {
      const html = renderToStaticMarkup(createElement(App, {
        en, setEn() {}, t: (es, eng) => en ? eng : es,
      }));
      const nav = html.match(/<nav .*?<\/nav>/s)?.[0];
      assert.ok(nav);
      assert.ok(nav.includes(en ? "Open menu" : "Abrir menú"));
      assert.ok(nav.includes(en ? "Switch to Spanish" : "Cambiar a inglés"));
      assert.match(nav, /aria-expanded="false"/);
      const id = nav.match(/aria-controls="([^"]+)"/)?.[1];
      assert.ok(id);
      assert.ok(nav.indexOf('id="' + id + '"') > nav.indexOf("aria-controls"));
      assert.ok(html.indexOf('class="skip-link"') >= 0);
      assert.match(html, /<main id="top" tabindex="-1">/i);
      for (const [, target] of nav.matchAll(/href="#([^"]+)"/g)) {
        assert.equal(html.split('id="' + target + '"').length, 2, target);
      }
    });
  }
});
