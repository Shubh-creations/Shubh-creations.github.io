/**
 * js/canvas-bg.js — GPU-Accelerated WebGL Spatial Topographic Field
 * Flowing Warm Sand LiDAR contour waves over pure #000000 matte black.
 * Gracefully falls back to Canvas 2D when WebGL is unavailable.
 * Pauses automatically on document.hidden & respects prefers-reduced-motion.
 */

(function () {
  "use strict";

  function initSpatialField(canvasId) {
    if (typeof window === "undefined") return null;
    const canvas = document.getElementById(canvasId || "spatial-webgl");
    if (!canvas) return null;

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      canvas.style.display = "none";
      return null;
    }

    // Attempt WebGL shader first for silk-smooth 60fps volumetric contours
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false
    });

    if (gl) {
      return createWebGLField(canvas, gl);
    }
    return createCanvas2DFallback(canvas);
  }

  function createWebGLField(canvas, gl) {
    const vertSrc = `
      attribute vec2 a_pos;
      void main() {
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    // Sculptural topographic contour field in Warm Sand (#D8CBB3) over #000000
    const fragSrc = `
      precision mediump float;
      uniform vec2 u_res;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform float u_scroll;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.02 + vec2(1.7, 9.2);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_res;
        float aspect = u_res.x / max(u_res.y, 1.0);
        vec2 p = (uv - vec2(0.5, 0.52)) * vec2(aspect, 1.0);

        vec2 m = (u_mouse - vec2(0.5, 0.52)) * vec2(aspect, 1.0);
        float mDist = length(p - m);
        float mLens = exp(-mDist * mDist * 5.2);

        // Domain-warped elevation field with gentle scroll parallax
        vec2 q = p * 2.15 + vec2(u_time * 0.032, -u_scroll * 0.25);
        q += (p - m) * mLens * 0.34;
        float warp = fbm(q + vec2(0.0, u_time * 0.02));
        float elev = fbm(q + warp * 1.45 + vec2(u_time * 0.022, -u_time * 0.018));

        // Crisp iso-elevation contour lines
        float contours = abs(fract(elev * 13.0) - 0.5);
        float line = smoothstep(0.055, 0.008, contours);

        // Secondary major index contours
        float majorC = abs(fract(elev * 3.25) - 0.5);
        float majorLine = smoothstep(0.042, 0.006, majorC);

        // Gentle atmospheric caustic ribbon near top-right / hero center
        float halo = exp(-pow(length(p - vec2(0.28, 0.14)), 2.0) * 1.65);
        float fadeTop = smoothstep(0.0, 0.42, uv.y) * smoothstep(1.08, 0.30, 1.0 - uv.y);
        float scrollFade = clamp(1.0 - u_scroll * 0.65, 0.16, 1.0);

        vec3 sand = vec3(0.847, 0.796, 0.702); // #D8CBB3
        vec3 warmWhite = vec3(0.95, 0.92, 0.85);

        float alpha = (line * 0.055 + majorLine * 0.095 + mLens * line * 0.20 + mLens * majorLine * 0.24) * fadeTop * scrollFade;
        alpha += halo * 0.038 * scrollFade;

        vec3 col = mix(sand, warmWhite, clamp(mLens * 0.8 + majorLine * 0.35, 0.0, 1.0));
        gl_FragColor = vec4(col * alpha, alpha);
      }
    `;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    }

    const vs = compile(gl.VERTEX_SHADER, vertSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return createCanvas2DFallback(canvas);

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      return createCanvas2DFallback(canvas);
    }

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uScroll = gl.getUniformLocation(prog, "u_scroll");

    let width = 0;
    let height = 0;
    let rafId = null;
    let startTime = performance.now();
    let targetMouse = { x: 0.68, y: 0.62 };
    let currentMouse = { x: 0.68, y: 0.62 };
    let scrollNorm = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      // Slight downscale keeps GPU silky cool while contours look ultra smooth
      const scale = window.innerWidth < 768 ? 0.65 : 0.78;
      width = Math.max(1, Math.floor(window.innerWidth * dpr * scale));
      height = Math.max(1, Math.floor(window.innerHeight * dpr * scale));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }

    function onMove(e) {
      targetMouse.x = e.clientX / Math.max(window.innerWidth, 1);
      targetMouse.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    }

    function onScroll() {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollNorm = Math.min(1, window.scrollY / max);
    }

    function onVisibility() {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(render);
      }
    }

    function render(now) {
      const elapsed = (now - startTime) * 0.001;
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.055;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.055;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, currentMouse.x, currentMouse.y);
      gl.uniform1f(uScroll, scrollNorm);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = requestAnimationFrame(render);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    onScroll();
    rafId = requestAnimationFrame(render);

    return {
      destroy: function () {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("scroll", onScroll);
        document.removeEventListener("visibilitychange", onVisibility);
      }
    };
  }

  function createCanvas2DFallback(canvas) {
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return null;

    let width = 0;
    let height = 0;
    let rafId = null;
    let mouse = { x: -1000, y: -1000 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onMove(e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }

    function draw(t) {
      ctx.clearRect(0, 0, width, height);
      const time = t * 0.0007;
      const spacing = width < 768 ? 52 : 44;

      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          const dist = Math.hypot(x - mouse.x, y - mouse.y);
          const prox = Math.max(0, 1 - dist / 210);
          const wave = Math.sin(x * 0.014 + time) * Math.cos(y * 0.014 + time);
          const alpha = 0.025 + prox * 0.22 + wave * 0.012;
          const r = 0.75 + prox * 1.35;
          ctx.fillStyle = `rgba(216, 203, 179, ${Math.max(0.012, alpha).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(draw);
      }
    });

    resize();
    rafId = requestAnimationFrame(draw);

    return {
      destroy: function () {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onMove);
      }
    };
  }

  class NeuralCanvas {
    constructor(canvasId) {
      this.field = initSpatialField(canvasId || "spatial-webgl");
    }
    destroy() {
      if (this.field && this.field.destroy) this.field.destroy();
    }
  }

  window.initSpatialField = initSpatialField;
  window.NeuralCanvas = NeuralCanvas;
})();
