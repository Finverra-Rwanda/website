import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

// The account screens ask for passwords and ID details but have no backend. They must not be able to send or keep them.
test("preview account screens cannot send or store what is typed", () => {
  const dir = "src/components/portal";
  let forms = 0;
  for (const file of readdirSync(dir)) {
    const source = readFileSync(`${dir}/${file}`, "utf8");
    const tags = source.match(/<form\b/g) ?? [];
    // method="dialog" outside a dialog means a native submit does nothing, even before the page is interactive
    assert.equal((source.match(/<form method="dialog" /g) ?? []).length, tags.length, `${file}: every form needs method="dialog" first`);
    assert.doesNotMatch(source, /\bfetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document\.cookie|[?&](email|password|code)=/, file);
    forms += tags.length;
  }
  assert.ok(forms >= 6, "the check found the forms");
});
