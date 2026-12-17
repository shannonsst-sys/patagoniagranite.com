import {
  cropFor,
  isCorner,
  tabletopCorners,
  isEllipse,
  isMode,
  placement,
  studioModes,
  type Mode,
} from "../data/slab-studio";

export function initStudio() {
  const root = document.querySelector("#slab-studio");
  if (!root) return;
  const el = <T extends HTMLElement>(id: string) =>
    document.getElementById(id) as T;
  const input = (id: string) => el<HTMLInputElement>(id);
  const select = (id: string) => el<HTMLSelectElement>(id);
  const layout = el<HTMLCanvasElement>("layout-view"),
    scene = el<HTMLCanvasElement>("scene-view");
  const lc = layout.getContext("2d"),
    sc = scene.getContext("2d");
  if (!lc || !sc) return;
  const quote = el<HTMLAnchorElement>("studio-quote"),
    download = el<HTMLButtonElement>("png-preview");
  const state = el<HTMLElement>("studio-status");
  const slab = select("slab-code"),
    modeEl = select("studio-mode"),
    base = select("base-style"),
    corners = select("corner-style");
  const tx = document.createElement("canvas"),
    tc = tx.getContext("2d");
  if (!tc) return;
  let photo: HTMLImageElement | null = null,
    token = 0;
  let shown = { l: 0, t: 0, f: 1, w: 0, h: 0 };
  let mode: Mode = "table";
  const number = (id: string) => input(id).valueAsNumber;
  const params = new URLSearchParams(location.search);
  for (const option of slab.options)
    if (option.value === params.get("slab")) slab.value = option.value;
  const requested = params.get("mode") ?? "";
  if (isMode(requested)) modeEl.value = requested;
  const initialBase = params.get("base");
  if (Array.from(base.options).some((o) => o.value === initialBase))
    base.value = initialBase!;
  function setMode(reset: boolean) {
    const val = modeEl.value;
    mode = isMode(val) ? val : "table";
    if (reset) {
      input("piece-w").value = String(studioModes[mode].w);
      input("piece-h").value = String(studioModes[mode].h);
    }
    el("length-name").textContent =
      mode === "round" ? "Diameter" : "Piece length";
    input("piece-h").hidden = mode === "round";
    el("width-label").hidden = mode === "round";
    el("corner-label").hidden = mode !== "table";
    el("base-label").hidden = !["table", "round", "oval"].includes(mode);
  }
  const gl=el<HTMLCanvasElement>("table-view");
  const toggle=el<HTMLButtonElement>("switch-view");
  const cameras=document.querySelectorAll<HTMLButtonElement>("[data-camera]");
  type Viewer=ReturnType<typeof import("./table-3d").createTable>;
  let viewer:Viewer|undefined, pending=false, failed=false, prefer3D=true;
  function fallback(){
    failed=true;
    showView();
  }
  gl.addEventListener("webglcontextlost",fallback);
  function showView(){
    const table=!el("base-label").hidden;
    const active=table&&!download.disabled;
    const visible=active&&prefer3D&&!failed&&!!viewer;
    gl.hidden=!visible;scene.hidden=visible;
    el("view-tools").hidden=!active;
    toggle.hidden=failed;
    toggle.textContent=prefer3D?"Show 2D":"Show 3D";
    cameras.forEach(b=>b.hidden=!visible);
    el("view-kind").textContent=visible?"3D concept":"2D concept";
    download.textContent=visible?"Download 3D view PNG":"Download 2D view PNG";
    el("view-help").textContent=failed?"3D unavailable (WebGL 2 or loading issue). Continue in 2D with all placement, export and quote controls.":visible?"Drag to rotate the camera. The cut stays fixed.":prefer3D?"Loading 3D · 2D available now.":"2D photo placement";
    if(active&&prefer3D&&!pending&&!viewer&&!failed){
      pending=true;
      import("./table-3d").then(({createTable})=>{
        if(failed)return;
        viewer=createTable(gl,tx,fallback);
        render();
      }).catch(fallback);
    }
  }
  toggle.onclick=()=>{prefer3D=!prefer3D;render()};
  cameras.forEach(b=>b.onclick=()=>viewer?.view(b.dataset.camera!));
  const setButtons = (valid: boolean) => {
    if (!valid) quote.removeAttribute("href");
    quote.setAttribute("aria-disabled", String(!valid));
    quote.tabIndex = valid ? 0 : -1;
    download.disabled = !valid;
    showView();
  };
  function shape(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    ellipse: boolean,
    radius = 0,
  ) {
    ctx.beginPath();
    if (ellipse)
      ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
    else if (radius > 0 && typeof ctx.roundRect === "function") ctx.roundRect(x, y, w, h, Math.min(radius, w / 2, h / 2));
    else ctx.rect(x, y, w, h);
  }
  function roundRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    fill: string | CanvasGradient,
  ) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function wall() {
    const g = sc!.createLinearGradient(0, 0, 850, 680);
    g.addColorStop(0, "#f6f0e7");
    g.addColorStop(1, "#d7c7b6");
    sc!.fillStyle = g;
    sc!.fillRect(0, 0, 1200, 760);
    sc!.fillStyle = "#c9b39d";
    sc!.fillRect(0, 558, 1200, 202);
    sc!.fillStyle = "#e4d5c5";
    sc!.fillRect(0, 548, 1200, 14);
    sc!.fillStyle = "rgba(110,85,66,.10)";
    for (const x of [150, 214, 933, 998, 1063]) sc!.fillRect(x, 72, 2, 476);
    sc!.fillStyle = "rgba(255,255,255,.21)";
    sc!.fillRect(61, 72, 122, 422);
    sc!.fillStyle = "#31241c";
    sc!.font = "600 22px system-ui";
    sc!.fillText(
      slab.value + "  /  " + studioModes[mode].label.toUpperCase(),
      54,
      48,
    );
    sc!.font = "16px system-ui";
    sc!.fillText("PHOTO-TEXTURE CONCEPT · NOT A CUTTING TEMPLATE", 54, 724);
  }
  const colors: Record<string, [string, string]> = {
    black: ["#231f1b", "#534c46"],
    bronze: ["#8b623d", "#c6a17c"],
    dark: ["#43352c", "#78604f"],
    brushed: ["#62696b", "#a8b1b3"],
    cross: ["#231f1b", "#534c46"],
  };
  function renderScene(w: number, h: number, ellipse: boolean, radius: number) {
    wall();
    const isTable = ["table", "oval", "round"].includes(mode);
    const upright = mode === "splash" || mode === "upstand";
    const scale = Math.min(790 / w, (upright ? 360 : 345) / h, 1.22);
    const W = w * scale,
      H = h * scale,
      shear = upright ? 0 : -0.53,
      depth = upright ? 1 : 0.56;
    const x = (1200 - W - shear * H) / 2,
      y = upright
        ? Math.max(115, 505 - H)
        : Math.max(161, 373 - depth * H * 0.5);
    const b = y + H * depth;
    const yFloor = isTable ? 567 : 581;
    sc!.save();
    sc!.filter = "blur(11px)";
    sc!.fillStyle = "rgba(62,45,31,.21)";
    sc!.beginPath();
    sc!.ellipse(
      605,
      yFloor + 22,
      Math.min(430, W * 0.52),
      31,
      0,
      0,
      Math.PI * 2,
    );
    sc!.fill();
    sc!.restore();
    const [dark, light] = colors[base.value] ?? colors.black;
    const gradient = sc!.createLinearGradient(x, b, x + W, b + 110);
    gradient.addColorStop(0, dark);
    gradient.addColorStop(0.52, light);
    gradient.addColorStop(1, dark);
    const legBaseX = 600 - W / 2;
    const joint = ellipse ? y + H * depth * 0.5 : b;
    const metalBar = (x1:number,y1:number,x2:number,y2:number, width:number) => {
      if (!sc) return;
      sc.save();
      sc.lineCap = "butt";
      sc.lineWidth = width + 5;
      sc.strokeStyle = dark;
      sc.beginPath();sc.moveTo(x1+2,y1+2);sc.lineTo(x2+2,y2+2);sc.stroke();
      sc.lineWidth = width;
      sc.strokeStyle = gradient;
      sc.beginPath();sc.moveTo(x1,y1);sc.lineTo(x2,y2);sc.stroke();
      sc.lineWidth = 1.5;
      sc.strokeStyle = "rgba(255,255,255,.22)";
      sc.beginPath();sc.moveTo(x1-3,y1);sc.lineTo(x2-3,y2);sc.stroke();
      sc.restore();
    };
    if (mode === "island" || mode === "counter" || upright) {
      const cabW = upright ? Math.min(750, Math.max(270, W)) : W * 0.94,
        cabX = 600 - cabW / 2,
        cabY = upright ? 506 : b + 3;
      roundRect(
        sc!,
        cabX,
        cabY,
        cabW,
        Math.max(70, yFloor - cabY),
        3,
        "#b29275",
      );
      for (let i = 1; i < 4; i++) {
        sc!.fillStyle = "#886e58";
        sc!.fillRect(
          cabX + (i * cabW) / 4,
          cabY + 1,
          2,
          Math.max(64, yFloor - cabY - 2),
        );
      }
      roundRect(sc!, cabX, cabY, cabW, 7, 2, "#ccb49e");
    } else if (base.value === "dark") {
      const stemW = Math.max(45, W * 0.19);
      roundRect(
        sc!,
        600 - stemW / 2,
        b - 12,
        stemW,
        Math.max(55, yFloor - b + 10),
        7,
        gradient,
      );
      sc!.beginPath();
      sc!.ellipse(600, yFloor, stemW * 0.93, 18, 0, 0, Math.PI * 2);
      sc!.fillStyle = gradient;
      sc!.fill();
    } else if (base.value === "black") {
      for (const side of [0.23, 0.77]) {
        const p = legBaseX + W * side, dx = Math.min(W * 0.10, H * 0.22);
        const front=p-dx, rear=p+dx, rearFloor=yFloor-H*0.16;
        metalBar(rear,y+H*depth*0.42,rear,rearFloor,15);
        metalBar(rear,rearFloor,front,yFloor,15);
        metalBar(front,joint-9,front,yFloor,15);
      }
    } else if (base.value === "cross") {
      for (const side of [0.18, 0.70]) {
        const p = legBaseX + W * side, spread = W * 0.15;
        metalBar(p,joint-5,p+spread,yFloor-4,16);
        metalBar(p+spread,joint-5,p,yFloor,16);
      }
    } else {
      for (const side of [0.16, 0.7]) {
        const lx = legBaseX + W * side;
        const lw = Math.max(29, W * (base.value === "bronze" ? 0.14 : 0.08));
        roundRect(
          sc!,
          lx,
          joint - 4,
          lw,
          Math.max(44, yFloor - joint + 6),
          base.value === "bronze" ? 8 : 2,
          gradient,
        );
      }
    }
    sc!.save();
    sc!.transform(1, 0, shear, depth, x, y);
    if (!upright) {
      // Extrude vertically in screen space rather than offsetting a duplicate top along the tabletop.
      const thickness = Math.min(10,Math.max(5,19*scale));
      const edgeShift = thickness / depth;
      shape(sc!, -shear*edgeShift, edgeShift, W, H, ellipse, radius*scale);
      sc!.save();sc!.clip();
      sc!.drawImage(tx,-shear*edgeShift,edgeShift,W,H);
      sc!.fillStyle="rgba(35,25,17,.40)";
      sc!.fillRect(-shear*edgeShift,edgeShift,W,H);
      sc!.restore();
    }
    shape(sc!, 0, 0, W, H, ellipse, radius * W / w);
    sc!.save();
    sc!.clip();
    sc!.drawImage(tx, 0, 0, W, H);
    sc!.restore();
    shape(sc!, 0, 0, W, H, ellipse, radius * W / w);
    sc!.strokeStyle = "rgba(52,42,31,.45)";
    sc!.lineWidth = 1.25;
    sc!.stroke();
    sc!.restore();
    sc!.fillStyle = "#31241c";
    sc!.textAlign = "right";
    sc!.fillText(w + " × " + h + " mm  /  " + number("angle") + "°", 1146, 724);
    sc!.textAlign = "left";
  }
  function render() {
    const a = number("degrees"),
      px = number("part-x"),
      py = number("part-y");
    el("angle-out").textContent = a + "°";
    el("x-out").textContent = px + "%";
    el("y-out").textContent = py + "%";
    const sw = number("slab-w"),
      sh = number("slab-h"),
      w = number("piece-w"),
      h = mode === "round" ? w : number("piece-h");
    setButtons(false);
    lc!.fillStyle = "#ebe4d7";
    lc!.fillRect(0, 0, 960, 580);
    wall();
    if (!input("degrees").validity.valid || !Number.isFinite(a)) {
      state.textContent =
        "Enter an angle from −180 to 180° in 0.1° increments.";
      return;
    }
    if (
      !photo ||
      ![sw, sh, w, h].every((n) => Number.isInteger(n) && n >= 50 && n <= 10000)
    ) {
      state.textContent = photo
        ? "Enter usable and piece dimensions, 50–10,000 mm."
        : "Loading the photographed slab face…";
      return;
    }
    const [x0, y0, x1, y1] = cropFor(slab.value),
      sx = x0 * photo.naturalWidth,
      sy = y0 * photo.naturalHeight,
      sourceW = (x1 - x0) * photo.naturalWidth,
      sourceH = (y1 - y0) * photo.naturalHeight;
    const f = Math.min(880 / sw, 500 / sh),
      left = (960 - sw * f) / 2,
      top = (580 - sh * f) / 2;
    shown = { l: left, t: top, f, w: sw, h: sh };
    lc!.drawImage(photo, sx, sy, sourceW, sourceH, left, top, sw * f, sh * f);
    const ellipse = isEllipse(mode),
      pos = placement(sw, sh, w, h, a, px / 100, py / 100, ellipse);
    if (!pos) {
      state.textContent =
        "This cut does not fit at this angle. Try a smaller piece or a different angle.";
      return;
    }
    lc!.save();
    lc!.translate(left + pos.x * f, top + pos.y * f);
    lc!.rotate((a * Math.PI) / 180);
    const corner = corners.value;
    const radius = mode === "table" && isCorner(corner) ? tabletopCorners[corner].radius : 0;
    shape(lc!, (-w * f) / 2, (-h * f) / 2, w * f, h * f, ellipse, radius * f);
    lc!.strokeStyle = "#21170e";
    lc!.lineWidth = 7;
    lc!.stroke();
    lc!.strokeStyle = "#fff6e0";
    lc!.lineWidth = 3;
    lc!.setLineDash([9, 5]);
    lc!.stroke();
    lc!.beginPath();
    lc!.moveTo(-12, 0);
    lc!.lineTo(12, 0);
    lc!.moveTo(0, -12);
    lc!.lineTo(0, 12);
    lc!.stroke();
    lc!.restore();
    const k = Math.min(1000 / w, 640 / h);
    tx.width = Math.max(1, Math.round(w * k));
    tx.height = Math.max(1, Math.round(h * k));
    tc!.setTransform(
      tx.width / w,
      0,
      0,
      tx.height / h,
      tx.width / 2,
      tx.height / 2,
    );
    tc!.rotate((-a * Math.PI) / 180);
    tc!.translate(-pos.x, -pos.y);
    tc!.drawImage(photo, sx, sy, sourceW, sourceH, 0, 0, sw, sh);
    renderScene(w, h, ellipse, radius);
    if(viewer&&prefer3D&&!failed&&!el("base-label").hidden){
      try{viewer.update({w,h,ellipse,radius,base:base.value})}catch{fallback()}
    }
    state.textContent = `${slab.value} · ${w} × ${h} mm · ${a}° · Design preview`;
    quote.href =
      "/contact/?" +
      new URLSearchParams({
        slab: slab.value,
        studio: mode,
        w: String(w),
        h: String(h),
        a: String(a),
        x: String(px),
        y: String(py),
        sw: String(sw),
        sh: String(sh),
        base: el("base-label").hidden ? "" : base.value,
        corner: mode === "table" && isCorner(corner) ? corner : "",
      }) +
      "#quote-form";
    setButtons(true);
  }
  function load() {
    const t = ++token,
      src = slab.selectedOptions[0]?.dataset.image;
    photo = null;
    render();
    if (!src) return;
    const sourceLink = el<HTMLAnchorElement>("original-slab-photo");
    if (sourceLink) {
      sourceLink.href = src;
      sourceLink.textContent = "Open the original " + slab.value + " photo ↗";
    }
    const im = new Image();
    im.onload = () => {
      if (t !== token) return;
      photo = im;
      render();
    };
    im.onerror = () => {
      if (t === token)
        state.textContent =
          "The slab photo did not load. Choose another slab or reload the page.";
    };
    im.src = src;
  }
  function move(ev: PointerEvent) {
    if (download.disabled || !photo || !shown.w) return;
    const w = number("piece-w"),
      h = mode === "round" ? w : number("piece-h"),
      a = number("angle");
    const left = placement(shown.w, shown.h, w, h, a, 0, 0, isEllipse(mode)),
      right = placement(shown.w, shown.h, w, h, a, 1, 1, isEllipse(mode));
    if (!left || !right) return;
    const r = layout.getBoundingClientRect(),
      x = (((ev.clientX - r.left) * 960) / r.width - shown.l) / shown.f,
      y = (((ev.clientY - r.top) * 580) / r.height - shown.t) / shown.f;
    const percent = (p: number, lo: number, hi: number) =>
      hi > lo
        ? Math.round(Math.max(0, Math.min(1, (p - lo) / (hi - lo))) * 100)
        : 50;
    input("part-x").value = String(percent(x, left.x, right.x));
    input("part-y").value = String(percent(y, left.y, right.y));
    render();
  }
  layout.addEventListener("pointerdown", (ev) => {
    layout.setPointerCapture(ev.pointerId);
    move(ev);
  });
  layout.addEventListener("pointermove", (ev) => {
    if (layout.hasPointerCapture(ev.pointerId)) move(ev);
  });
  modeEl.addEventListener("change", () => {
    setMode(true);
    render();
  });
  slab.addEventListener("change", () => {
    input("slab-w").value = "3200";
    input("slab-h").value = "1800";
    load();
  });
  input("degrees").addEventListener("input", () => {
    input("angle").value = input("degrees").value;
    render();
  });
  input("angle").addEventListener("input", () => {
    input("degrees").value = input("angle").value;
    render();
  });
  base.addEventListener("change", render);
  corners.addEventListener("change", render);
  for (const id of [
    "slab-w",
    "slab-h",
    "piece-w",
    "piece-h",
    "part-x",
    "part-y",
  ])
    input(id).addEventListener("input", render);
  el("center-cut").addEventListener("click", () => {
    input("degrees").value = input("angle").value = "0";
    input("part-x").value = "50";
    input("part-y").value = "50";
    render();
  });
  quote.addEventListener("click", (ev) => {
    if (quote.getAttribute("aria-disabled") === "true") ev.preventDefault();
  });
  download.addEventListener("click", () => {
    const output=gl.hidden?scene:gl;
    const filename=slab.value+"-"+mode+(gl.hidden?"-2D":"-3D")+"-concept.png";
    output.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob),
        a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  });
  setMode(true);
  load();
}
