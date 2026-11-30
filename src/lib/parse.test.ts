import assert from "node:assert/strict";
import { test } from "node:test";
import { assetUrl, parseProjects, parseTeam, parseTestimonials } from "./parse.ts";

test("public project data never carries investor-only fields", () => {
  const [p] = parseProjects(
    { projects: [{ id: 7, title: "T", description: "D", funding_needed: "9M", expected_roi: "20%", owner_phone: "07" }] },
    "https://api.example",
  );
  assert.deepEqual(Object.keys(p).sort(), ["id", "image", "location", "reference", "sector", "stage", "summary", "title"]);
  assert.ok(!JSON.stringify(p).match(/9M|20%/));
});

test("bad API payloads give empty lists instead of crashing", () => {
  for (const bad of [null, "oops", 5, {}, { projects: "x" }, [null, 3]]) {
    assert.deepEqual(parseProjects(bad, ""), []);
    assert.deepEqual(parseTeam(bad, ""), []);
    assert.deepEqual(parseTestimonials(bad), []);
  }
});

test("only web and upload image paths are accepted", () => {
  assert.equal(assetUrl("/uploads/a.png", "https://x"), "https://x/uploads/a.png");
  assert.equal(assetUrl("javascript:alert(1)", "https://x"), "");
});
