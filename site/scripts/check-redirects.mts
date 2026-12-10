import assert from "node:assert";
import { readFileSync } from "node:fs";
import { oldSiteRedirects } from "../next.config.ts";
const r = oldSiteRedirects(readFileSync(new URL("../../docs/redirect-map.csv", import.meta.url), "utf8"));
const by = Object.fromEntries(r.map((x) => [x.source, x.destination]));
assert.equal(by["/products/"], "/doors/");
assert.equal(by["/veneers/"], "/finishes/");
assert.equal(by["/partners/chennai/"], "/partners/?city=chennai");
assert.equal(by["/hardware/"], "/technology/#theft");
assert.equal(by["/wall-wrap/"], "/frames/");
assert.equal(by["/technology/"], undefined); // same URL on the new site, no redirect
assert.ok(!r.some((x) => x.source.startsWith("/blogs")), "blog URLs must not redirect");
assert.ok(!r.some((x) => x.source === x.destination), "no loops");
assert.equal(by["/"], undefined, "home must not redirect");
assert.ok(r.every((x) => /\/($|[?#])/.test(x.destination)), "every destination keeps the trailing slash");
console.log(r.length, "redirects ok");
