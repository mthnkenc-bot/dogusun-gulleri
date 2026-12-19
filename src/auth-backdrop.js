(function (root) {
  "use strict";

  var rafId = 0;
  var activeCanvas = null;
  var gl = null;
  var ctx2d = null;
  var program = null;
  var vbo = null;
  var ibo = null;
  var bgProgram = null;
  var bgVbo = null;
  var uLoc = {};
  var bgLoc = {};
  var vertexData = null;

  var resizeHandler = null;
  var pointerMoveHandler = null;
  var pointerDownHandler = null;
  var pointerLeaveHandler = null;

  var width = 0;
  var height = 0;
  var dpr = 1;
  var lastTime = 0;
  var elapsed = 0;

  // 3D world configuration
  var CAM_Z = 6.2;
  var FOV_RAD = (48 * Math.PI) / 180;
  var TOTAL_COUNT = 780;
  var GOLDEN_ANGLE = 2.399963229728653;

  // Vertex layout: x, y, u, v, r, g, b, a (8 floats per vertex, 4 verts per capsule)
  var FLOATS_PER_VERT = 8;
  var VERTS_PER_QUAD = 4;

  var particles = [];

  // Smooth cursor-tracking 3D magnetic focal point
  var pointerActive = false;
  var lastPointerTime = -10;
  var pointerNdcX = -0.32;
  var pointerNdcY = 0.04;

  var targetX = -1.3;
  var targetY = 0.1;
  var focusX = -1.3;
  var focusY = 0.1;
  var focusZ = 0;
  var focusVelX = 0;
  var focusVelY = 0;

  // Subtle 3D camera parallax orbit
  var camX = 0;
  var camY = 0;

  // Click magnetic pull surge (briefly tightens the sphere to 0.62x)
  var surgeTime = -10;

  // EngliStudy Palette (normalized 0..1 RGB — crisper alabaster vs crimson contrast)
  var COL_CRIMSON = [0.902, 0.224, 0.275];     // #E63946
  var COL_BRIGHT_RED = [1.0, 0.353, 0.396];    // #FF5A65
  var COL_CORAL = [1.0, 0.56, 0.48];           // warm crimson highlight
  var COL_DEEP_RUBY = [0.58, 0.09, 0.14];
  var COL_ALABASTER = [0.949, 0.941, 0.922];   // #F2F0EB
  var COL_SLATE = [0.533, 0.576, 0.667];       // #8893AA

  function prefersReducedMotion() {
    return Boolean(
      root &&
      root.matchMedia &&
      root.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  function mixColor(a, b, t) {
    var k = clamp(t, 0, 1);
    return [
      lerp(a[0], b[0], k),
      lerp(a[1], b[1], k),
      lerp(a[2], b[2], k)
    ];
  }

  // ---- Minimal 4x4 Matrix Math (column-major for WebGL) ----
  function perspectiveMat4(fov, aspect, near, far) {
    var f = 1.0 / Math.tan(fov * 0.5);
    var nf = 1.0 / (near - far);
    return [
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0
    ];
  }

  function lookAtMat4(ex, ey, ez, tx, ty, tz) {
    var zx = ex - tx;
    var zy = ey - ty;
    var zz = ez - tz;
    var zLen = Math.hypot(zx, zy, zz) || 1;
    zx /= zLen; zy /= zLen; zz /= zLen;

    var xx = zz;
    var xy = 0;
    var xz = -zx;
    var xLen = Math.hypot(xx, xy, xz) || 1;
    xx /= xLen; xy /= xLen; xz /= xLen;

    var yx = zy * xz - zz * xy;
    var yy = zz * xx - zx * xz;
    var yz = zx * xy - zy * xx;

    return [
      xx, yx, zx, 0,
      xy, yy, zy, 0,
      xz, yz, zz, 0,
      -(xx * ex + xy * ey + xz * ez),
      -(yx * ex + yy * ey + yz * ez),
      -(zx * ex + zy * ey + zz * ez),
      1
    ];
  }

  function multiplyMat4(a, b) {
    var out = new Array(16);
    for (var col = 0; col < 4; col++) {
      var bc = col * 4;
      for (var row = 0; row < 4; row++) {
        out[bc + row] =
          a[row] * b[bc] +
          a[row + 4] * b[bc + 1] +
          a[row + 8] * b[bc + 2] +
          a[row + 12] * b[bc + 3];
      }
    }
    return out;
  }

  function projectPoint(vp, x, y, z) {
    var cx = vp[0] * x + vp[4] * y + vp[8] * z + vp[12];
    var cy = vp[1] * x + vp[5] * y + vp[9] * z + vp[13];
    var cz = vp[2] * x + vp[6] * y + vp[10] * z + vp[14];
    var cw = vp[3] * x + vp[7] * y + vp[11] * z + vp[15];
    if (cw <= 0.15) return null;
    var invW = 1.0 / cw;
    var ndcX = cx * invW;
    var ndcY = cy * invW;
    var ndcZ = cz * invW;
    return {
      sx: (ndcX * 0.5 + 0.5) * width,
      sy: (0.5 - ndcY * 0.5) * height,
      ndcZ: ndcZ,
      w: cw
    };
  }

  /**
   * 950 stateful 3D particles with:
   * - Ambient home across full 3D frustum (x:-7..7, y:-4.5..4.5, z:-2.8..1.8)
   * - Personal dense filled-sphere target offset (r = 0.10 .. 2.35, NO empty hole!)
   * - ~45% core swarm that always streams straight to the cursor sphere
   */
  function createParticles() {
    var list = [];
    for (var i = 0; i < TOTAL_COUNT; i++) {
      var u = (i + 0.5) / TOTAL_COUNT;
      // Full-viewport 3D ambient home position
      var hx = (Math.random() - 0.5) * 14.0;
      var hy = (Math.random() - 0.5) * 9.0;
      var hz = -2.8 + Math.random() * 4.6;

      // Dense filled 3D sphere slot (Fibonacci sphere direction * inward-biased radius)
      var ny = 1 - 2 * u;
      var radXZ = Math.sqrt(Math.max(0, 1 - ny * ny));
      var theta = i * GOLDEN_ANGLE;
      // Balanced filled 3D sphere slot (clean inner breathing room, no muddy clump)
      var sr = 0.18 + Math.pow(Math.random(), 1.15) * 2.35;
      var ox = Math.cos(theta) * radXZ * sr;
      var oy = ny * sr;
      var oz = Math.sin(theta) * radXZ * sr;

      var isCoreSwarm = i < Math.floor(TOTAL_COUNT * 0.42);
      var startX = isCoreSwarm ? focusX + ox : hx;
      var startY = isCoreSwarm ? focusY + oy : hy;
      var startZ = isCoreSwarm ? oz : hz;

      list.push({
        hx: hx,
        hy: hy,
        hz: hz,
        px: startX,
        py: startY,
        pz: startZ,
        vx: 0,
        vy: 0,
        vz: 0,
        ox: ox,
        oy: oy,
        oz: oz,
        sr: sr,
        isCoreSwarm: isCoreSwarm,
        stiffness: isCoreSwarm ? (5.2 + Math.random() * 4.8) : (3.2 + Math.random() * 3.8),
        damping: 0.84 + Math.random() * 0.08,
        phase: Math.random() * Math.PI * 2,
        baseWidth: 1.55 + Math.random() * 1.95,
        colorSeed: Math.random(),
        attractSmooth: isCoreSwarm ? 1 : 0
      });
    }
    return list;
  }

  // ---- WebGL Shaders ----
  var BG_VERT = [
    "attribute vec2 aPos;",
    "varying vec2 vUv;",
    "void main() {",
    "  vUv = aPos * 0.5 + 0.5;",
    "  gl_Position = vec4(aPos, 0.0, 1.0);",
    "}"
  ].join("\n");

  var BG_FRAG = [
    "precision mediump float;",
    "varying vec2 vUv;",
    "uniform vec2 uFocus;",
    "uniform vec2 uRes;",
    "uniform float uSurge;",
    "void main() {",
    "  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);",
    "  vec2 p = (vUv - 0.5) * aspect;",
    "  vec2 f = (uFocus - 0.5) * aspect;",
    "  vec3 base = mix(vec3(0.043, 0.047, 0.067), vec3(0.072, 0.062, 0.088), vUv.y * 0.65 + vUv.x * 0.35);",
    "  float dFocus = length(p - f);",
    "  float coreGlow = exp(-dFocus * dFocus * (6.8 - uSurge * 1.5)) * (0.15 + uSurge * 0.12);",
    "  float haloGlow = exp(-dFocus * dFocus * 1.75) * 0.055;",
    "  vec3 col = base + vec3(0.90, 0.22, 0.27) * (coreGlow + haloGlow) + vec3(0.95, 0.94, 0.92) * exp(-dFocus * dFocus * 24.0) * 0.032;",
    "  float vig = smoothstep(1.38, 0.22, length(p));",
    "  col *= mix(0.60, 1.0, vig);",
    "  gl_FragColor = vec4(col, 1.0);",
    "}"
  ].join("\n");

  var PARTICLE_VERT = [
    "attribute vec2 aPos;",
    "attribute vec2 aUv;",
    "attribute vec4 aColor;",
    "uniform vec2 uRes;",
    "varying vec2 vUv;",
    "varying vec4 vColor;",
    "void main() {",
    "  vUv = aUv;",
    "  vColor = aColor;",
    "  vec2 clip = vec2((aPos.x / uRes.x) * 2.0 - 1.0, 1.0 - (aPos.y / uRes.y) * 2.0);",
    "  gl_Position = vec4(clip, 0.0, 1.0);",
    "}"
  ].join("\n");

  // Crisp anti-aliased rounded SDF pill/capsule (tight edge, subtle luminous sheen)
  var PARTICLE_FRAG = [
    "precision mediump float;",
    "varying vec2 vUv;",
    "varying vec4 vColor;",
    "void main() {",
    "  vec2 p = vec2(max(abs(vUv.x) - 0.56, 0.0) / 0.44, vUv.y);",
    "  float d = length(p);",
    "  float core = 1.0 - smoothstep(0.56, 0.92, d);",
    "  float glow = exp(-d * d * 3.8) * 0.18;",
    "  float a = clamp(core + glow, 0.0, 1.0) * vColor.a;",
    "  if (a < 0.004) discard;",
    "  gl_FragColor = vec4(vColor.rgb * (1.0 + core * 0.16), a);",
    "}"
  ].join("\n");

  function compileShader(context, type, source) {
    var shader = context.createShader(type);
    context.shaderSource(shader, source);
    context.compileShader(shader);
    if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) {
      context.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function linkProgram(context, vsSrc, fsSrc) {
    var vs = compileShader(context, context.VERTEX_SHADER, vsSrc);
    var fs = compileShader(context, context.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    var prog = context.createProgram();
    context.attachShader(prog, vs);
    context.attachShader(prog, fs);
    context.linkProgram(prog);
    context.deleteShader(vs);
    context.deleteShader(fs);
    if (!context.getProgramParameter(prog, context.LINK_STATUS)) {
      context.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  function initWebGL(canvas) {
    var opts = { alpha: false, antialias: true, depth: false, premultipliedAlpha: false, powerPreference: "high-performance" };
    var context = canvas.getContext("webgl2", opts) || canvas.getContext("webgl", opts) || canvas.getContext("experimental-webgl", opts);
    if (!context) return false;

    var bProg = linkProgram(context, BG_VERT, BG_FRAG);
    var pProg = linkProgram(context, PARTICLE_VERT, PARTICLE_FRAG);
    if (!bProg || !pProg) return false;

    gl = context;
    bgProgram = bProg;
    program = pProg;

    bgVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bgVbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    bgLoc = {
      aPos: gl.getAttribLocation(bgProgram, "aPos"),
      uFocus: gl.getUniformLocation(bgProgram, "uFocus"),
      uRes: gl.getUniformLocation(bgProgram, "uRes"),
      uSurge: gl.getUniformLocation(bgProgram, "uSurge")
    };

    vertexData = new Float32Array(TOTAL_COUNT * VERTS_PER_QUAD * FLOATS_PER_VERT);
    vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, vertexData.byteLength, gl.DYNAMIC_DRAW);

    var useUint32 = gl.getParameter(gl.VERSION).indexOf("WebGL 2") !== -1 || Boolean(gl.getExtension("OES_element_index_uint"));
    var indices = useUint32 ? new Uint32Array(TOTAL_COUNT * 6) : new Uint16Array(TOTAL_COUNT * 6);
    for (var i = 0; i < TOTAL_COUNT; i++) {
      var v0 = i * 4;
      var idx = i * 6;
      indices[idx] = v0;
      indices[idx + 1] = v0 + 1;
      indices[idx + 2] = v0 + 2;
      indices[idx + 3] = v0 + 2;
      indices[idx + 4] = v0 + 1;
      indices[idx + 5] = v0 + 3;
    }
    ibo = gl.createBuffer();
    ibo._indexType = useUint32 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

    uLoc = {
      aPos: gl.getAttribLocation(program, "aPos"),
      aUv: gl.getAttribLocation(program, "aUv"),
      aColor: gl.getAttribLocation(program, "aColor"),
      uRes: gl.getUniformLocation(program, "uRes")
    };

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    return true;
  }

  function sizeCanvas() {
    if (!activeCanvas) return;
    var rect = activeCanvas.getBoundingClientRect();
    var cssW = Math.max(1, Math.round(rect.width || root.innerWidth || 1280));
    var cssH = Math.max(1, Math.round(rect.height || root.innerHeight || 720));
    dpr = Math.min(root.devicePixelRatio || 1, 2);

    width = cssW;
    height = cssH;
    activeCanvas.width = Math.round(cssW * dpr);
    activeCanvas.height = Math.round(cssH * dpr);

    if (gl) {
      gl.viewport(0, 0, activeCanvas.width, activeCanvas.height);
    } else if (ctx2d) {
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function updateTargetsFromPointer() {
    var aspect = width / Math.max(height, 1);
    var halfH = Math.tan(FOV_RAD * 0.5) * CAM_Z;
    var halfW = halfH * aspect;
    targetX = pointerNdcX * halfW;
    targetY = pointerNdcY * halfH;
  }

  function computeParticleColor(attract, coreProx, angleSeed, depth01, speed) {
    // Ambient uncaptured particles stay calm slate/alabaster stardust
    var ambientCol = mixColor(COL_SLATE, COL_ALABASTER, angleSeed * 0.55);
    if (attract < 0.05) return ambientCol;

    // Concentrated 3D sphere rotates between luminous crimson, warm coral, and crisp alabaster
    var lobe = 0.5 + 0.5 * Math.sin(angleSeed * Math.PI * 2 + elapsed * 0.55 + depth01 * 1.4);
    var activeCol;
    if (lobe < 0.42) {
      activeCol = mixColor(COL_DEEP_RUBY, COL_CRIMSON, lobe / 0.42);
    } else if (lobe < 0.72) {
      activeCol = mixColor(COL_CRIMSON, mixColor(COL_BRIGHT_RED, COL_CORAL, coreProx * 0.65), (lobe - 0.42) / 0.30);
    } else {
      activeCol = mixColor(COL_BRIGHT_RED, COL_ALABASTER, (lobe - 0.72) / 0.28);
    }

    // Highlight inflowing streams & dense center core
    var hotLift = clamp(coreProx * 0.32 + Math.min(0.28, speed * 0.05), 0, 0.42);
    activeCol = mixColor(activeCol, COL_ALABASTER, hotLift);
    return mixColor(ambientCol, activeCol, attract);
  }

  function stepAndProjectParticles(dt, staticFrame) {
    var aspect = width / Math.max(height, 1);
    var proj = perspectiveMat4(FOV_RAD, aspect, 0.2, 40.0);
    var view = lookAtMat4(camX, camY, CAM_Z, camX * 0.25, camY * 0.25, 0);
    var vp = multiplyMat4(proj, view);

    // Tactile click magnetic surge: briefly tightens the 3D sphere radius to 0.62x
    var surgeAge = elapsed - surgeTime;
    var surgeAmount = 0;
    if (!staticFrame && surgeAge >= 0 && surgeAge < 0.75) {
      surgeAmount = Math.sin((surgeAge / 0.75) * Math.PI);
    }
    var sphereScale = 1.0 - surgeAmount * 0.38 + Math.sin(elapsed * 0.9) * 0.05;

    // 3D rotation of the concentrated sphere (continuous yaw + pitch tracking cursor)
    var yaw = elapsed * 0.32 + pointerNdcX * 0.85;
    var pitch = Math.sin(elapsed * 0.22) * 0.24 - pointerNdcY * 0.65;
    var cosY = Math.cos(yaw);
    var sinY = Math.sin(yaw);
    var cosP = Math.cos(pitch);
    var sinP = Math.sin(pitch);

    var captureR = 4.8 + surgeAmount * 1.4;
    var drawn = 0;
    var frameScale = staticFrame ? 0 : Math.min(1.5, dt * 60);

    for (var i = 0; i < TOTAL_COUNT; i++) {
      var p = particles[i];

      // Rotate particle's 3D slot inside the concentrated sphere
      var rx1 = p.ox * cosY + p.oz * sinY;
      var rz1 = -p.ox * sinY + p.oz * cosY;
      var ry = p.oy * cosP - rz1 * sinP;
      var rz = p.oy * sinP + rz1 * cosP;
      var rx = rx1;

      var sxTarget = focusX + rx * sphereScale;
      var syTarget = focusY + ry * sphereScale;
      var szTarget = focusZ + rz * sphereScale;

      // Determine magnetic attraction weight based on distance from ambient home to cursor
      var distHome = Math.hypot(p.hx - focusX, p.hy - focusY, (p.hz - focusZ) * 0.55);
      var rawAttract = p.isCoreSwarm ? 1.0 : clamp(1.0 - distHome / captureR, 0, 1);
      rawAttract = rawAttract * rawAttract * (3 - 2 * rawAttract); // smoothstep

      // Ambient drifting home target
      var ambX = p.hx + Math.sin(elapsed * 0.19 + p.phase) * 0.28;
      var ambY = p.hy + Math.cos(elapsed * 0.15 + p.phase) * 0.22;
      var ambZ = p.hz + Math.sin(elapsed * 0.13 + p.phase * 1.3) * 0.18;

      var desiredX = lerp(ambX, sxTarget, rawAttract);
      var desiredY = lerp(ambY, syTarget, rawAttract);
      var desiredZ = lerp(ambZ, szTarget, rawAttract);

      if (!staticFrame) {
        var pullK = p.stiffness * (1.0 + surgeAmount * 0.9);
        p.vx += (desiredX - p.px) * pullK * dt;
        p.vy += (desiredY - p.py) * pullK * dt;
        p.vz += (desiredZ - p.pz) * pullK * dt;

        var damp = Math.pow(p.damping, frameScale);
        p.vx *= damp;
        p.vy *= damp;
        p.vz *= damp;

        p.px += p.vx * dt;
        p.py += p.vy * dt;
        p.pz += p.vz * dt;
        p.attractSmooth = lerp(p.attractSmooth, rawAttract, 1 - Math.exp(-dt * 4.5));
      } else {
        p.px = desiredX;
        p.py = desiredY;
        p.pz = desiredZ;
        p.attractSmooth = rawAttract;
      }

      var attract = p.attractSmooth;
      var speed = Math.hypot(p.vx, p.vy, p.vz);

      // Compute 3D orientation vector: live velocity/inflow when streaming, orbital tangent when settled
      var dirX, dirY, dirZ;
      if (speed > 0.35) {
        dirX = p.vx / speed;
        dirY = p.vy / speed;
        dirZ = p.vz / speed;
      } else {
        // Gentle orbital tangent around the sphere's Y axis
        var tx = rz;
        var ty = ry * 0.25;
        var tz = -rx;
        var tLen = Math.hypot(tx, ty, tz) || 1;
        dirX = tx / tLen;
        dirY = ty / tLen;
        dirZ = tz / tLen;
      }

      // Refined short 3D capsule segment (clear ~2.2x pill when active, crisp micro-dots when ambient)
      var halfLen3D = (0.015 + attract * 0.036 + Math.min(0.08, speed * 0.015)) * (1 + surgeAmount * 0.2);
      var p0 = projectPoint(vp, p.px - dirX * halfLen3D, p.py - dirY * halfLen3D, p.pz - dirZ * halfLen3D);
      var p1 = projectPoint(vp, p.px + dirX * halfLen3D, p.py + dirY * halfLen3D, p.pz + dirZ * halfLen3D);
      if (!p0 || !p1) continue;

      var sx = (p0.sx + p1.sx) * 0.5;
      var sy = (p0.sy + p1.sy) * 0.5;
      if (sx < -32 || sx > width + 32 || sy < -32 || sy > height + 32) continue;

      var distFocus = Math.hypot(p.px - focusX, p.py - focusY, p.pz - focusZ);
      var coreProx = clamp(1.0 - distFocus / 2.6, 0, 1);
      var depth01 = clamp((p.pz + 2.8) / 4.8, 0, 1);
      var persp = clamp(5.8 / ((p0.w + p1.w) * 0.5), 0.45, 2.05);

      var radiusPx = (0.50 + p.baseWidth * (0.24 + attract * 0.38 + coreProx * 0.22)) * persp * 0.56;

      // Soften slightly behind right-side Auth Card on wide desktop screens
      var cardQuiet = 1.0;
      if (width >= 920 && sx > width * 0.55 && sy > height * 0.12 && sy < height * 0.9) {
        cardQuiet = 0.56;
      }

      var twinkle = 0.78 + 0.22 * Math.sin(elapsed * 1.6 + p.phase);
      var alpha = clamp((0.14 + attract * 0.60 + coreProx * 0.22) * (0.42 + depth01 * 0.58) * twinkle * cardQuiet, 0.05, 0.95);
      var rgb = computeParticleColor(attract, coreProx, p.colorSeed, depth01, speed);
      var cr = rgb[0], cg = rgb[1], cb = rgb[2];

      if (gl && vertexData) {
        var vx = p1.sx - p0.sx;
        var vy = p1.sy - p0.sy;
        var len2D = Math.hypot(vx, vy);
        var ux = len2D > 0.001 ? vx / len2D : 1;
        var uy = len2D > 0.001 ? vy / len2D : 0;
        var nx = -uy;
        var ny = ux;

        // Crisp max 9px half-length pill/capsule (never fuzzy blobs or long warp streaks)
        var halfLenPx = Math.min(9.0, Math.max(len2D * 0.5, radiusPx * (0.25 + attract * 0.85)) + radiusPx * 0.35);
        var halfW = radiusPx + 0.85;

        var ax = sx - ux * halfLenPx;
        var ay = sy - uy * halfLenPx;
        var bx = sx + ux * halfLenPx;
        var by = sy + uy * halfLenPx;

        var off = drawn * VERTS_PER_QUAD * FLOATS_PER_VERT;
        vertexData[off] = ax + nx * halfW;
        vertexData[off + 1] = ay + ny * halfW;
        vertexData[off + 2] = -1; vertexData[off + 3] = 1;
        vertexData[off + 4] = cr; vertexData[off + 5] = cg; vertexData[off + 6] = cb; vertexData[off + 7] = alpha;

        vertexData[off + 8] = ax - nx * halfW;
        vertexData[off + 9] = ay - ny * halfW;
        vertexData[off + 10] = -1; vertexData[off + 11] = -1;
        vertexData[off + 12] = cr; vertexData[off + 13] = cg; vertexData[off + 14] = cb; vertexData[off + 15] = alpha;

        vertexData[off + 16] = bx + nx * halfW;
        vertexData[off + 17] = by + ny * halfW;
        vertexData[off + 18] = 1; vertexData[off + 19] = 1;
        vertexData[off + 20] = cr; vertexData[off + 21] = cg; vertexData[off + 22] = cb; vertexData[off + 23] = alpha;

        vertexData[off + 24] = bx - nx * halfW;
        vertexData[off + 25] = by - ny * halfW;
        vertexData[off + 26] = 1; vertexData[off + 27] = -1;
        vertexData[off + 28] = cr; vertexData[off + 29] = cg; vertexData[off + 30] = cb; vertexData[off + 31] = alpha;
        drawn++;
      } else if (ctx2d) {
        ctx2d.strokeStyle = "rgba(" + Math.round(cr * 255) + "," + Math.round(cg * 255) + "," + Math.round(cb * 255) + "," + alpha.toFixed(3) + ")";
        ctx2d.lineWidth = Math.max(1.1, radiusPx * 1.35);
        ctx2d.beginPath();
        ctx2d.moveTo(p0.sx, p0.sy);
        ctx2d.lineTo(p1.sx, p1.sy);
        ctx2d.stroke();
        drawn++;
      }
    }

    return { drawn: drawn, surgeAmount: surgeAmount };
  }

  function renderFrame(dt, staticFrame) {
    if (gl) {
      var res = stepAndProjectParticles(dt, staticFrame);
      var focusU = clamp(0.5 + (focusX / (Math.tan(FOV_RAD * 0.5) * CAM_Z * (width / Math.max(height, 1)))) * 0.5, 0, 1);
      var focusV = clamp(0.5 + (focusY / (Math.tan(FOV_RAD * 0.5) * CAM_Z)) * 0.5, 0, 1);

      gl.useProgram(bgProgram);
      gl.bindBuffer(gl.ARRAY_BUFFER, bgVbo);
      gl.enableVertexAttribArray(bgLoc.aPos);
      gl.vertexAttribPointer(bgLoc.aPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(bgLoc.uFocus, focusU, focusV);
      gl.uniform2f(bgLoc.uRes, width, height);
      gl.uniform1f(bgLoc.uSurge, res.surgeAmount);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (res.drawn > 0) {
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, vertexData.subarray(0, res.drawn * VERTS_PER_QUAD * FLOATS_PER_VERT));
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);

        var stride = FLOATS_PER_VERT * 4;
        gl.enableVertexAttribArray(uLoc.aPos);
        gl.vertexAttribPointer(uLoc.aPos, 2, gl.FLOAT, false, stride, 0);
        gl.enableVertexAttribArray(uLoc.aUv);
        gl.vertexAttribPointer(uLoc.aUv, 2, gl.FLOAT, false, stride, 8);
        gl.enableVertexAttribArray(uLoc.aColor);
        gl.vertexAttribPointer(uLoc.aColor, 4, gl.FLOAT, false, stride, 16);
        gl.uniform2f(uLoc.uRes, width, height);
        gl.drawElements(gl.TRIANGLES, res.drawn * 6, ibo._indexType, 0);
      }
      return;
    }

    if (ctx2d) {
      var bg = ctx2d.createLinearGradient(0, 0, width * 0.45, height);
      bg.addColorStop(0, "#0b0c11");
      bg.addColorStop(0.55, "#0d0e13");
      bg.addColorStop(1, "#131118");
      ctx2d.fillStyle = bg;
      ctx2d.fillRect(0, 0, width, height);
      ctx2d.lineCap = "round";
      stepAndProjectParticles(dt, staticFrame);
    }
  }

  function tick(now) {
    if (!activeCanvas) return;
    if (!lastTime) lastTime = now;
    var dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    elapsed += dt;

    // Gentle autonomous orbit when idle or outside window
    if (!pointerActive || elapsed - lastPointerTime > 4.5) {
      var homeNdcX = width < 920 ? 0.0 : -0.34;
      var homeNdcY = width < 920 ? 0.28 : 0.04;
      pointerNdcX = homeNdcX + Math.sin(elapsed * 0.34) * 0.14;
      pointerNdcY = homeNdcY + Math.cos(elapsed * 0.27) * 0.1;
    }
    updateTargetsFromPointer();

    // Smooth damped tracking of the magnetic focal point
    var stiffness = 20.0;
    var damping = 6.2;
    focusVelX += ((targetX - focusX) * stiffness - focusVelX * damping) * dt;
    focusVelY += ((targetY - focusY) * stiffness - focusVelY * damping) * dt;
    focusX += focusVelX * dt;
    focusY += focusVelY * dt;

    // Subtle 3D camera parallax
    var camEase = 1 - Math.exp(-dt * 3.0);
    camX = lerp(camX, pointerNdcX * 1.15, camEase);
    camY = lerp(camY, pointerNdcY * 0.72, camEase);

    renderFrame(dt, false);
    rafId = root.requestAnimationFrame(tick);
  }

  function stop() {
    if (rafId && root.cancelAnimationFrame) {
      root.cancelAnimationFrame(rafId);
    }
    rafId = 0;
    lastTime = 0;

    if (root.removeEventListener) {
      if (resizeHandler) root.removeEventListener("resize", resizeHandler);
      if (pointerMoveHandler) root.removeEventListener("pointermove", pointerMoveHandler);
      if (pointerDownHandler) root.removeEventListener("pointerdown", pointerDownHandler);
      if (pointerLeaveHandler) root.removeEventListener("pointerleave", pointerLeaveHandler);
    }
    resizeHandler = null;
    pointerMoveHandler = null;
    pointerDownHandler = null;
    pointerLeaveHandler = null;

    if (gl) {
      try {
        if (vbo) gl.deleteBuffer(vbo);
        if (ibo) gl.deleteBuffer(ibo);
        if (bgVbo) gl.deleteBuffer(bgVbo);
        if (program) gl.deleteProgram(program);
        if (bgProgram) gl.deleteProgram(bgProgram);
      } catch (e) {}
    }
    gl = null;
    ctx2d = null;
    vbo = null;
    ibo = null;
    bgVbo = null;
    program = null;
    bgProgram = null;
    vertexData = null;
    activeCanvas = null;
  }

  function start(canvas) {
    stop();
    if (!canvas || typeof canvas.getContext !== "function") return;

    activeCanvas = canvas;
    elapsed = 0;
    lastTime = 0;
    surgeTime = -10;
    pointerActive = false;
    lastPointerTime = -10;

    if (!initWebGL(canvas)) {
      ctx2d = canvas.getContext("2d");
      if (!ctx2d) {
        activeCanvas = null;
        return;
      }
    }

    sizeCanvas();

    pointerNdcX = width < 920 ? 0.0 : -0.34;
    pointerNdcY = width < 920 ? 0.28 : 0.04;
    updateTargetsFromPointer();
    focusX = targetX; focusY = targetY;
    focusVelX = 0; focusVelY = 0;
    camX = pointerNdcX * 0.9; camY = pointerNdcY * 0.55;

    particles = createParticles();

    var reduced = prefersReducedMotion();

    resizeHandler = function () {
      sizeCanvas();
      if (reduced) renderFrame(0, true);
    };

    pointerMoveHandler = function (ev) {
      if (width <= 0 || height <= 0) return;
      pointerNdcX = clamp((ev.clientX / width) * 2 - 1, -1, 1);
      pointerNdcY = clamp(1 - (ev.clientY / height) * 2, -1, 1);
      pointerActive = true;
      lastPointerTime = elapsed;
    };

    pointerDownHandler = function (ev) {
      if (width <= 0 || height <= 0) return;
      pointerNdcX = clamp((ev.clientX / width) * 2 - 1, -1, 1);
      pointerNdcY = clamp(1 - (ev.clientY / height) * 2, -1, 1);
      surgeTime = elapsed;
      pointerActive = true;
      lastPointerTime = elapsed;
    };

    pointerLeaveHandler = function () {
      pointerActive = false;
    };

    if (root.addEventListener) {
      root.addEventListener("resize", resizeHandler, { passive: true });
      if (!reduced) {
        root.addEventListener("pointermove", pointerMoveHandler, { passive: true });
        root.addEventListener("pointerdown", pointerDownHandler, { passive: true });
        root.addEventListener("pointerleave", pointerLeaveHandler, { passive: true });
      }
    }

    if (reduced) {
      renderFrame(0, true);
      return;
    }

    renderFrame(0.016, false);
    if (root.requestAnimationFrame) {
      rafId = root.requestAnimationFrame(tick);
    }
  }

  var api = {
    start: start,
    stop: stop
  };

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.AuthBackdrop = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
