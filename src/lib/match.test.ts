import assert from "node:assert/strict";
import { test } from "node:test";
import { matchProjects } from "./match.ts";

const projects = [
  { id: "a", sector: "Education", stage: "Prototype" },
  { id: "b", sector: "Agri-Business", stage: "Startup" },
  { id: "c", sector: "Electronic", stage: "Prototype" },
];
const ids = (sectors: string[], stages: string[]) => matchProjects(projects, { sectors, stages }).map((p) => p.id).join("");

test("investor interests narrow the projects; an empty choice means any", () => {
  assert.equal(ids([], []), "abc");
  assert.equal(ids(["Education", "Electronic"], []), "ac");
  assert.equal(ids([], ["Startup"]), "b");
  assert.equal(ids(["Education"], ["Startup"]), "");
});
