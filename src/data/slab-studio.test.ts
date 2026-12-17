import { expect, test } from "vitest";
import {
  placement,
  isEllipse,
  studioModes,
  cropFor,
  type Mode,
} from "./slab-studio";
import { slabs } from "./slabs";

test("PAT-01 centred rectangular limits in example millimetres", () => {
  for (const a of [0, 36.5, 37]) {
    const p = placement(3200, 1800, 1800, 900, a, 0.5, 0.5, false);
    expect(p).toEqual(a === 37 ? null : { x: 1600, y: 900 });
  }
});
test("all photographed faces have explicit interior windows", () => {
  for (const slab of slabs) {
    const [l, t, r, b] = cropFor(slab.code);
    expect(l > 0 && l < r && r < 1 && t > 0 && t < b && b < 1).toBe(true);
  }
  expect(() => cropFor("unknown")).toThrow();
});
for (const mode of Object.keys(studioModes) as Mode[])
  test(mode + " stays inside at placement limits", () => {
    const { w, h } = studioModes[mode],
      oval = isEllipse(mode);
    for (const a of [-180, -42.7, 0, 36.5, 90, 173.8]) {
      for (const x of [0, 0.43, 1])
        for (const y of [0, 0.88, 1]) {
          const p = placement(3200, 2500, w, h, a, x, y, oval)!;
          const rad = (a * Math.PI) / 180;
          for (let i = 0; i < 32; i++) {
            const theta = (i * Math.PI) / 16;
            const u = (w / 2) * (oval ? Math.cos(theta) : i % 2 ? 1 : -1),
              v = (h / 2) * (oval ? Math.sin(theta) : i % 4 < 2 ? 1 : -1);
            expect(
              Math.abs(p.x + u * Math.cos(rad) - v * Math.sin(rad) - 1600),
            ).toBeLessThanOrEqual(1600.000001);
            expect(
              Math.abs(p.y + v * Math.cos(rad) + u * Math.sin(rad) - 1250),
            ).toBeLessThanOrEqual(1250.000001);
          }
        }
    }
    expect(placement(3200, 1800, 3400, h, 0, 0, 0, oval)).toBeNull();
  });
