export type Mode =
  "table" | "oval" | "round" | "island" | "counter" | "splash" | "upstand";
export const studioModes = {
  table: { label: "Rectangular table", w: 1800, h: 900 },
  oval: { label: "Oval table", w: 1800, h: 900 },
  round: { label: "Round table", w: 1200, h: 1200 },
  island: { label: "Kitchen island stone top", w: 2200, h: 1000 },
  counter: { label: "Straight countertop", w: 2000, h: 620 },
  upstand: { label: "Low upstand (short backsplash strip)", w: 1800, h: 100 },
  splash: { label: "Full-height backsplash panel", w: 1800, h: 750 },
} as const;
export const isMode = (key: string): key is Mode =>
  Object.hasOwn(studioModes, key);
export const tabletopCorners = {
  square: { radius: 0, label: "square corners" },
  soft: { radius: 20, label: "soft corners (20 mm example radius)" },
  round: { radius: 60, label: "more rounded corners (60 mm example radius)" },
} as const;
export const isCorner = (key:string): key is keyof typeof tabletopCorners =>
  Object.hasOwn(tabletopCorners, key);
export const isEllipse = (mode: Mode) => mode === "oval" || mode === "round";
export const extent = (
  width: number,
  height: number,
  degrees: number,
  ellipse: boolean,
) => {
  const a = (degrees * Math.PI) / 180,
    c = Math.abs(Math.cos(a)),
    s = Math.abs(Math.sin(a)),
    x = width / 2,
    y = height / 2;
  return ellipse
    ? [Math.hypot(x * c, y * s), Math.hypot(x * s, y * c)]
    : [x * c + y * s, x * s + y * c];
};
export function placement(
  sw: number,
  sh: number,
  w: number,
  h: number,
  a: number,
  px: number,
  py: number,
  ellipse: boolean,
) {
  const [ex, ey] = extent(w, h, a, ellipse);
  if (
    ![sw, sh, w, h, a, px, py].every(Number.isFinite) ||
    Math.min(sw, sh, w, h) <= 0 ||
    px < 0 ||
    px > 1 ||
    py < 0 ||
    py > 1 ||
    ex * 2 > sw + 1e-7 ||
    ey * 2 > sh + 1e-7
  )
    return null;
  return {
    x: ex + px * Math.max(0, sw - ex * 2),
    y: ey + py * Math.max(0, sh - ey * 2),
  };
}
// Conservative stone-only windows: avoid the display background and lower support blocks.
export const cropFor = (code: string): [number, number, number, number] => {
  const crop: Record<string, [number, number, number, number]> = {
    "PAT-01": [0.224, 0.166, 0.795, 0.825],
    "PAT-02": [0.224, 0.204, 0.791, 0.781],
    "PAT-03": [0.154, 0.195, 0.837, 0.839],
    "PAT-04": [0.222, 0.205, 0.799, 0.785],
    "PAT-05": [0.235, 0.204, 0.767, 0.801],
    "PAT-06": [0.185, 0.196, 0.821, 0.81],
    "PAT-07": [0.221, 0.213, 0.791, 0.803],
    "PAT-08": [0.214, 0.208, 0.784, 0.793],
    "PAT-09": [0.216, 0.21, 0.792, 0.787],
    "PAT-10": [0.221, 0.2, 0.788, 0.796],
    "PAT-11": [0.235, 0.204, 0.784, 0.805],
    "PAT-12": [0.205, 0.204, 0.795, 0.806],
    "PAT-13": [0.205, 0.213, 0.806, 0.807],
    "PAT-14": [0.223, 0.221, 0.766, 0.794],
  };
  if (!Object.hasOwn(crop, code)) throw new Error("Uncalibrated slab");
  const [l, t, r, b] = crop[code];
  // Additional margin inside photo edges and above support blocks.
  return [l + 0.018, t + 0.018, r - 0.018, b - 0.024];
};
export const studioDimension = (value: string | null) => {
  const n = Number(value);
  return value && Number.isInteger(n) && n >= 50 && n <= 10000 ? n : null;
};
export function initStudioInquiry(doc = document, search = location.search) {
  const p = new URLSearchParams(search),
    mode = p.get("studio") ?? "",
    code = (p.get("slab") ?? "").toUpperCase();
  const w = studioDimension(p.get("w")),
    h = studioDimension(p.get("h")),
    sw = studioDimension(p.get("sw")),
    sh = studioDimension(p.get("sh"));
  const a = Number(p.get("a")),
    x = Number(p.get("x")),
    y = Number(p.get("y"));
  if (
    !["a", "x", "y"].every((k) => p.get(k)?.trim()) ||
    (mode === "round" && w !== h) ||
    !isMode(mode) ||
    !/^PAT-(0[1-9]|1[0-4])$/.test(code) ||
    !w ||
    !h ||
    !sw ||
    !sh ||
    Math.abs(a) > 180 ||
    !placement(sw, sh, w, h, a, x / 100, y / 100, isEllipse(mode)) ||
    p.has("table")
  )
    return;
  const finishes = {
    black: "matte black steel U-frame",
    bronze: "brushed bronze twin plinth",
    dark: "dark bronze pedestal",
    cross: "black steel X-frame",
    brushed: "brushed stainless steel",
  } as Record<string, string>;
  const key = p.get("base") ?? "";
  const base = Object.hasOwn(finishes, key) ? finishes[key] : null;
  if (["table", "oval", "round"].includes(mode) && !base) return;
  const option =
    base && ["table", "oval", "round"].includes(mode)
      ? ` with ${base} base`
      : "";
  const cornerKey = p.get("corner") ?? "";
  const corner = mode === "table" && isCorner(cornerKey) ? `, ${tabletopCorners[cornerKey].label}` : "";
  const label = `${studioModes[mode].label}${option}${corner} — ${code} · ${w} × ${h} mm`;
  const msg = `Please quote ${label}.${option ? "" : " Itemized stone fabrication only."}\nReference visualization: ${a}° rotation; X ${x}%, Y ${y}% of available travel from top left; modeled usable face ${sw} × ${sh} mm (to verify).\nDelivery city and postcode:\nQuantity:\nOther requirements:`;
  const box = doc.querySelector<HTMLTextAreaElement>("#message"),
    tag = doc.querySelector<HTMLElement>("#selected-table"),
    wa = doc.querySelector<HTMLAnchorElement>("#quote-whatsapp"),
    sel = doc.querySelector<HTMLSelectElement>("#application");
  if (box && !box.value.trim()) box.value = msg;
  if (tag) {
    tag.textContent = label;
    tag.hidden = false;
  }
  if (sel && sel.value === "Slab supply")
    sel.value = ["table", "oval", "round"].includes(mode)
      ? "Finished dining table"
      : "Kitchen / countertop";
  if (wa?.dataset.whatsapp) {
    const dest = doc.querySelector<HTMLInputElement>("#destination");
    const update = () => {
      wa.href =
        "https://wa.me/" +
        wa.dataset.whatsapp +
        "?text=" +
        encodeURIComponent(
          (box?.value || msg) +
            (dest?.value ? "\nDestination: " + dest.value : ""),
        );
    };
    box?.addEventListener("input", update);
    dest?.addEventListener("input", update);
    update();
  }
}
