import * as T from "three";

import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Piece = {
  w: number;
  h: number;
  ellipse: boolean;
  radius: number;
  base: string;
};
const up = new T.Vector3(0, 1, 0);

// Local XY matches the source crop (positive Y points to the back).
function stone(p: Piece, thickness: number) {
  const a = p.w / 2,
    b = p.h / 2;
  const r = Math.min(p.radius, a, b),
    bevel = Math.min(3, thickness * 0.15);
  const path = new T.Shape();
  if (p.ellipse) path.absellipse(0, 0, a, b, 0, Math.PI * 2, false, 0);
  else if (r) {
    path.moveTo(-a + r, -b);
    path.lineTo(a - r, -b);
    path.absarc(a - r, -b + r, r, -Math.PI / 2, 0, false);
    path.lineTo(a, b - r);
    path.absarc(a - r, b - r, r, 0, Math.PI / 2, false);
    path.lineTo(-a + r, b);
    path.absarc(-a + r, b - r, r, Math.PI / 2, Math.PI, false);
    path.lineTo(-a, -b + r);
    path.absarc(-a + r, -b + r, r, Math.PI, Math.PI * 1.5, false);
  } else {
    path.moveTo(-a, -b);
    path.lineTo(a, -b);
    path.lineTo(a, b);
    path.lineTo(-a, b);
    path.closePath();
  }
  const g = new T.ExtrudeGeometry(path, {
    depth: thickness - 2 * bevel,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelOffset: -bevel,
    bevelSegments: 5,
    curveSegments: p.ellipse ? 96 : 14,
  });
  const { position, uv } = g.attributes;
  for (let i = 0; i < position.count; i++) {
    // Turn a narrow strip inside the selected perimeter down the edge.
    const inset = Math.min(
      0.08,
      Math.max(0, thickness - bevel - position.getZ(i)) / Math.min(a, b),
    );
    uv.setXY(
      i,
      0.5 + (position.getX(i) * (1 - inset)) / p.w,
      0.5 + (position.getY(i) * (1 - inset)) / p.h,
    );
  }
  g.translate(0, 0, bevel);
  g.rotateX(-Math.PI / 2);
  return g;
}

export function createTable(
  canvas: HTMLCanvasElement,
  source: HTMLCanvasElement,
  fail: () => void,
) {
  const context = canvas.getContext("webgl2", {
    antialias: true,
    preserveDrawingBuffer: true,
    alpha: false,
  });
  if (!context) throw Error("WebGL2 unavailable");
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.debug.onShaderError = fail;
  const scene = new T.Scene(),
    model = new T.Group();
  scene.add(model);
  const camera = new T.PerspectiveCamera(
    30,
    canvas.width / canvas.height,
    1,
    100000,
  );
  // Reflect broad studio softboxes in the metal without external HDR downloads.
  const studio = document.createElement("canvas");
  studio.width = 512;
  studio.height = 256;
  const light = studio.getContext("2d")!;
  const backdrop = light.createLinearGradient(0, 0, 0, 256);
  backdrop.addColorStop(0, "#ffffff");
  backdrop.addColorStop(0.49, "#484641");
  backdrop.addColorStop(0.52, "#161410");
  backdrop.addColorStop(1, "#d7ccbe");
  light.fillStyle = backdrop;
  light.fillRect(0, 0, 512, 256);
  for (const [x, width] of [
    [18, 65],
    [100, 8],
    [186, 39],
    [310, 80],
    [450, 18],
  ]) {
    light.fillStyle = "#ffffff";
    light.fillRect(x, 20, width, 195);
  }
  const env = new T.CanvasTexture(studio);
  env.mapping = T.EquirectangularReflectionMapping;
  env.colorSpace = T.SRGBColorSpace;
  scene.environment = env;
  scene.environmentIntensity = 1.38;
  scene.background = new T.Color(0xeee9e2);
  scene.fog = new T.FogExp2(0xeee9e2, 0.000082);
  const key = new T.DirectionalLight(0xfff2e3, 1.12);
  key.position.set(-2600, 4400, 2800);
  scene.add(key);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  key.castShadow = true;
  key.shadow.intensity = 0.18;
  key.shadow.radius = 6;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0003;
  renderer.shadowMap.autoUpdate = false;
  const floor = new T.Mesh(
    new T.PlaneGeometry(100000, 100000),
    new T.MeshStandardMaterial({ color: 0xbfb6ad, roughness: 1 }),
  );
  floor.receiveShadow = true;
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);
  const map = new T.CanvasTexture(source);
  let textureWidth = source.width,
    textureHeight = source.height;
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  const face = new T.MeshBasicMaterial({ map, fog: false });
  const edge = new T.MeshStandardMaterial({
    map,
    roughness: 0.25,
    metalness: 0.06,
    fog: false,
  });
  const metal = new T.MeshStandardMaterial({
    metalness: 0.87,
    roughness: 0.32,
    fog: false,
  });
  const occlusion = document.createElement("canvas");
  occlusion.width = occlusion.height = 128;
  const ctx = occlusion.getContext("2d")!,
    grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "#21170eff");
  grad.addColorStop(0.45, "#21170e99");
  grad.addColorStop(1, "#21170e00");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const shadowMap = new T.CanvasTexture(occlusion);
  const shadows = [0.23, 0.62].map(
    (opacity) =>
      new T.MeshBasicMaterial({
        map: shadowMap,
        transparent: true,
        depthWrite: false,
        opacity,
      }),
  );
  function add(
    g: T.BufferGeometry,
    m: T.Material | T.Material[],
    x: number,
    y: number,
    z: number,
  ) {
    const mesh = new T.Mesh(g, m);
    mesh.castShadow = g.type !== "PlaneGeometry";
    mesh.position.set(x, y, z);
    model.add(mesh);
    return mesh;
  }
  function shade(x: number, z: number, w: number, d: number, contact = true) {
    add(new T.PlaneGeometry(w, d), shadows[+contact], x, 0.28, z).rotation.x =
      -Math.PI / 2;
  }
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    return add(
      new RoundedBoxGeometry(
        w,
        h,
        d,
        2,
        Math.min(5, w * 0.1, h * 0.1, d * 0.1),
      ),
      metal,
      x,
      y,
      z,
    );
  }
  let yaw = -0.55,
    pitch = 0.46,
    points: T.Vector3[] = [],
    keyed = "",
    height = 750;
  function build(p: Piece) {
    for (const mesh of model.children) (mesh as T.Mesh).geometry.dispose();
    model.clear();
    const { w, h, base } = p;
    const unit = Math.min(1, w / 900, h / 650);
    height = 750 * unit;
    const span = Math.max(w, h, height);
    key.position.set(-0.34, 1, 0.38).multiplyScalar(span * 2);
    Object.assign(key.shadow.camera, {
      left: -span,
      right: span,
      top: span,
      bottom: -span,
      near: 1,
      far: span * 5,
    });
    key.shadow.camera.updateProjectionMatrix();
    renderer.shadowMap.needsUpdate = true;
    const t = 30 * unit,
      leg = height - t,
      s = 46 * unit;
    add(stone(p, t), [face, edge], 0, leg, 0);
    shade(w * 0.04, -h * 0.06, w * 1.64, h * 1.85, false);
    shade(0, 0, w * 1.28, h * 1.46, false);
    metal.color.set(
      (
        {
          black: 0x343434,
          bronze: 0xc79760,
          dark: 0x755137,
          cross: 0x282625,
          brushed: 0xe5ebf0,
        } as Record<string, number>
      )[base],
    );
    metal.roughness =
      base === "black" ? 0.48 : base === "brushed" ? 0.18 : 0.28;
    if (base === "dark") {
      const radius = Math.min(w, h) * 0.29;
      function drum(rt: number, rb: number, y: number, d: number) {
        add(new T.CylinderGeometry(rt, rb, d, 96), metal, 0, y + d / 2, 0);
      }
      drum(radius, radius, 0, s * 0.52);
      drum(radius * 0.42, radius * 0.72, s * 0.52, leg - s);
      drum(radius * 0.72, radius * 0.72, leg - s * 0.48, s * 0.48);
      shade(0, 0, radius * 3.3, radius * 3.3);
    } else
      for (const dir of [-1, 1]) {
        const x = dir * w * (p.ellipse ? 0.255 : 0.294),
          z = h * (p.ellipse ? 0.245 : 0.32);
        if (base === "bronze") {
          const width = Math.min(w * 0.165, 300 * unit);
          const plinth = add(
            new T.CylinderGeometry(1, 1, leg, 80),
            metal,
            x,
            leg / 2,
            0,
          );
          plinth.scale.set(width / 2, 1, z);
          shade(x, 0, width * 2, z * 3.4);
        } else if (base === "brushed") {
          for (const side of [-1, 1]) {
            const depth = side * z;
            add(
              new T.CylinderGeometry(s * 0.68, s * 0.38, leg, 48),
              metal,
              x,
              leg / 2,
              depth,
            );
            shade(x, depth, s * 3.8, s * 3.8);
          }
        } else {
          const cross = base === "cross";
          const bar = cross ? s * 0.42 : s;
          for (const y of [bar / 2, leg - bar / 2])
            box(x, y, 0, s * 1.6, bar, z * 2 + s);
          shade(x, 0, s * 4, z * 3.7);
          for (const side of [-1, 1]) {
            if (cross) {
              // Trim diagonal ends on horizontal planes against the rails.
              const d = leg - 2 * bar;
              const g = new T.BoxGeometry(s * 0.77, d, s);
              g.applyMatrix4(
                new T.Matrix4().makeShear(0, 0, 0, (side * 2 * z) / d, 0, 0),
              );
              g.computeVertexNormals();
              add(g, metal, x + side * s * 0.39, leg / 2, 0);
            } else box(x, leg / 2, side * z, s * 1.55, leg - 2 * bar, s);
            shade(x, side * z, s * 3.4, s * 3.4);
          }
        }
      }
    model.updateMatrixWorld();
    // Common camera envelope keeps framing stable when comparing bases.
    points = [];
    for (const i of [-1, 1])
      for (const j of [-1, 1])
        points.push(new T.Vector3(i * w * 0.35, 0, j * h * 0.36));
    for (const obj of model.children) {
      const mesh = obj as T.Mesh;
      if (mesh.geometry.type === "PlaneGeometry") continue;
      const v = mesh.geometry.attributes.position;
      for (let i = 0; i < v.count; i++)
        points.push(
          new T.Vector3()
            .fromBufferAttribute(v, i)
            .applyMatrix4(mesh.matrixWorld),
        );
    }
  }
  function draw() {
    if (!points.length) return;
    const target = new T.Vector3(
      0,
      height * (0.51 + 0.49 * Math.sin(pitch) ** 3),
      0,
    );
    const direction = new T.Vector3(
      Math.sin(yaw) * Math.cos(pitch),
      Math.sin(pitch),
      Math.cos(yaw) * Math.cos(pitch),
    );
    const right = new T.Vector3().crossVectors(up, direction).normalize(),
      vertical = new T.Vector3().crossVectors(direction, right);
    let distance = 1;
    const delta = new T.Vector3();
    for (const point of points) {
      delta.subVectors(point, target);
      distance = Math.max(
        distance,
        delta.dot(direction) +
          Math.max(
            Math.abs(delta.dot(right)) / camera.aspect,
            Math.abs(delta.dot(vertical)),
          ) *
            4.38,
      );
    }
    camera.position.copy(target).addScaledVector(direction, distance);
    camera.near = distance * 0.04;
    camera.far = distance * 20;
    camera.updateProjectionMatrix();
    camera.lookAt(target);
    (scene.fog as T.FogExp2).density = 0.27 / distance;
    renderer.render(scene, camera);
  }
  let lastX = 0,
    lastY = 0,
    frame = 0;
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    lastX = e.clientX;
    lastY = e.clientY;
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!canvas.hasPointerCapture(e.pointerId)) return;
    yaw -= ((e.clientX - lastX) * 5) / canvas.clientWidth;
    pitch = T.MathUtils.clamp(
      pitch + ((e.clientY - lastY) * 3) / canvas.clientHeight,
      0.055,
      Math.PI / 2 - 0.0001,
    );
    lastX = e.clientX;
    lastY = e.clientY;
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0;
        draw();
      });
  });
  return {
    update(piece: Piece) {
      const k = JSON.stringify(piece);
      if (k !== keyed) {
        build(piece);
        keyed = k;
      }
      // WebGL2 texture storage is immutable. Reallocate when the crop aspect changes.
      if (textureWidth !== source.width || textureHeight !== source.height) {
        map.dispose();
        textureWidth = source.width;
        textureHeight = source.height;
      }
      map.needsUpdate = true;
      draw();
    },
    view(name: string) {
      [yaw, pitch] =
        name === "front"
          ? [0, 0.21]
          : name === "top"
            ? [0, Math.PI / 2 - 0.0001]
            : [-0.55, 0.46];
      draw();
    },
  };
}
