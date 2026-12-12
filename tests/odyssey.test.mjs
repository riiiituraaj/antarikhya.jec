import test from "node:test";
import assert from "node:assert/strict";
import { sessions, milestones } from "../src/odyssey/content.ts";
import { chapters, positions, rotation, hit } from "../src/odyssey/scene.ts";

test("The 2026–27 role lists retain cross-department assignments and supplied spellings", () => {
  const { leaders, advisors, departments } = sessions.find(
    (s) => s.label === "2026–27",
  );
  assert.equal(leaders.length, 3);
  assert.equal(advisors.length, 9);
  assert.ok(advisors.includes("Ritu Raj Bora"));
  assert.ok(
    departments
      .find((d) => d.name === "Telescope")
      .heads.includes("Rituraj Bora"),
  );
  assert.deepEqual(
    departments.map((d) => [d.heads.length, d.coordinators.length]),
    [
      [2, 9],
      [2, 4],
      [2, 2],
      [2, 4],
      [2, 4],
      [2, 3],
      [2, 3],
      [4, 2],
      [3, 3],
    ],
  );
  assert.deepEqual(
    departments
      .filter((d) => d.coordinators.includes("Sampriti Paul"))
      .map((d) => d.name),
    ["Management", "Public Relations (PR)"],
  );
});
test("History covers the pause, revival and future without a fictional 2023 chapter", () => {
  assert.deepEqual(
    milestones.map((m) => m[0]),
    ["2019", "2019–2022", "2022", "2024", "2025", "2026", "Future"],
  );
});
test("Scroll and reverse scroll remain finite from opening to final frame", () => {
  for (const aspect of [
    320 / 568,
    390 / 844,
    768 / 1024,
    1,
    1.6,
    2560 / 1440,
    844 / 390,
  ]) {
    const end = (chapters.length - 1) * 100;
    const forward = Array.from({ length: end + 1 }, (_, i) =>
      positions(i / 100, aspect, 0, 0),
    );
    for (let i = end; i >= 0; i--) {
      const view = positions(i / 100, aspect, 0, 0);
      assert.deepEqual(view, forward[i]);
      for (const disc of Object.values(view)) {
        assert.ok(disc.every(Number.isFinite));
        assert.ok(disc[2] >= 0);
      }
    }
  }
});
test("Only actual bodies and rings accept a drag", () => {
  const { earth } = positions(0, 1.6, 0, 0);
  assert.equal(hit("earth", earth, 0, -0.26, rotation()), true);
  assert.equal(hit("earth", earth, 0, 0.25, rotation()), false);
  assert.equal(hit("saturn", [0, 0, 0.2], 0.34, 0, rotation(0.42)), true);
  assert.equal(hit("saturn", [0, 0, 0.2], 0, 0.35, rotation(0.42)), false);
});
