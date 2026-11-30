/* Subtle paper stock and box edges; text uses native browser rendering. */
(() => {
  'use strict';
  const root = document.documentElement;
  // Decorative box-edge grain is independent of text.
  const ns = 'http://www.w3.org/2000/svg';
  const definitions = document.createElementNS(ns, 'svg');
  definitions.setAttribute('width', '0');
  definitions.setAttribute('height', '0');
  definitions.setAttribute('aria-hidden', 'true');
  definitions.classList.add('print-definitions');
  definitions.innerHTML = `<defs>
    <filter id="printed-rule" x="-5%" y="-15%" width="110%" height="130%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.78 0.54" numOctaves="3" seed="17" result="rule-tooth"/>
      <feDisplacementMap in="SourceGraphic" in2="rule-tooth" scale="0.32" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="printed-ink-display" x="-4%" y="-14%" width="108%" height="128%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="0.48" result="spread"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.026 0.028" numOctaves="2" seed="7" result="macro"/>
      <feDisplacementMap in="spread" in2="macro" scale="0.95" xChannelSelector="R" yChannelSelector="G" result="m1"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.24 0.24" numOctaves="2" seed="19" result="micro"/>
      <feDisplacementMap in="m1" in2="micro" scale="0.38" xChannelSelector="R" yChannelSelector="G" result="m2"/>
      <feColorMatrix in="macro" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0" result="weightAlpha"/>
      <feComposite in="m2" in2="weightAlpha" operator="arithmetic" k1="0" k2="1" k3="0.24" k4="0" result="weighted"/>
      <feComponentTransfer in="weighted">
        <feFuncA type="linear" slope="3.8" intercept="-1.75"/>
      </feComponentTransfer>
    </filter>
    <filter id="printed-ink-body" x="-3%" y="-12%" width="106%" height="124%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="0.26" result="spread"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.042 0.045" numOctaves="2" seed="11" result="macro"/>
      <feDisplacementMap in="spread" in2="macro" scale="0.40" xChannelSelector="R" yChannelSelector="G" result="m1"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.34 0.34" numOctaves="2" seed="23" result="micro"/>
      <feDisplacementMap in="m1" in2="micro" scale="0.18" xChannelSelector="R" yChannelSelector="G" result="m2"/>
      <feColorMatrix in="macro" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0" result="weightAlpha"/>
      <feComposite in="m2" in2="weightAlpha" operator="arithmetic" k1="0" k2="1" k3="0.20" k4="0" result="weighted"/>
      <feComponentTransfer in="weighted">
        <feFuncA type="linear" slope="3.4" intercept="-1.48"/>
      </feComponentTransfer>
    </filter>
    <filter id="printed-ink-fine" x="-4%" y="-15%" width="108%" height="130%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="0.16" result="spread"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.06 0.065" numOctaves="1" seed="17" result="macro"/>
      <feDisplacementMap in="spread" in2="macro" scale="0.18" xChannelSelector="R" yChannelSelector="G" result="m1"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.38 0.38" numOctaves="1" seed="31" result="micro"/>
      <feDisplacementMap in="m1" in2="micro" scale="0.09" xChannelSelector="R" yChannelSelector="G" result="m2"/>
      <feColorMatrix in="macro" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0" result="weightAlpha"/>
      <feComposite in="m2" in2="weightAlpha" operator="arithmetic" k1="0" k2="1" k3="0.14" k4="0" result="weighted"/>
      <feComponentTransfer in="weighted">
        <feFuncA type="linear" slope="3.0" intercept="-1.18"/>
      </feComponentTransfer>
    </filter>
    <filter id="printed-ink-display-soft" x="-4%" y="-14%" width="108%" height="128%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="0.30" result="spread"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.028 0.030" numOctaves="2" seed="7" result="macro"/>
      <feDisplacementMap in="spread" in2="macro" scale="0.52" xChannelSelector="R" yChannelSelector="G" result="m1"/>
      <feColorMatrix in="macro" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0" result="weightAlpha"/>
      <feComposite in="m1" in2="weightAlpha" operator="arithmetic" k1="0" k2="1" k3="0.18" k4="0" result="weighted"/>
      <feComponentTransfer in="weighted">
        <feFuncA type="linear" slope="2.6" intercept="-1.00"/>
      </feComponentTransfer>
    </filter>
    <filter id="printed-ink-body-soft" x="-3%" y="-12%" width="106%" height="124%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation="0.18" result="spread"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.045 0.048" numOctaves="1" seed="11" result="macro"/>
      <feDisplacementMap in="spread" in2="macro" scale="0.18" xChannelSelector="R" yChannelSelector="G" result="m1"/>
      <feColorMatrix in="macro" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0" result="weightAlpha"/>
      <feComposite in="m1" in2="weightAlpha" operator="arithmetic" k1="0" k2="1" k3="0.14" k4="0" result="weighted"/>
      <feComponentTransfer in="weighted">
        <feFuncA type="linear" slope="2.2" intercept="-0.74"/>
      </feComponentTransfer>
    </filter>
  </defs>`;
  document.body.prepend(definitions);
  root.classList.add('print-finish');

  // Render selection highlights on a separate overlay so native ::selection
  // never enters SourceGraphic (keeps the ink shader active and sharp while selecting).
  const selLayer = document.createElement('div');
  selLayer.className = 'ink-selection-layer';
  selLayer.setAttribute('aria-hidden', 'true');
  document.body.append(selLayer);
  let selFrame = 0;
  function renderSelection() {
    selFrame = 0;
    selLayer.textContent = '';
    const sel = window.getSelection?.();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    // Measure relative to the overlay itself so collapsed body margins (e.g. .site-header margin-top)
    // never shift the highlight vertically below the text.
    const origin = selLayer.getBoundingClientRect();
    const frag = document.createDocumentFragment();
    for (let i = 0; i < sel.rangeCount; i++) {
      for (const r of sel.getRangeAt(i).getClientRects()) {
        if (r.width < 0.5 || r.height < 0.5) continue;
        const box = document.createElement('span');
        box.className = 'ink-selection-rect';
        box.style.left = `${r.left - origin.left}px`;
        box.style.top = `${r.top - origin.top}px`;
        box.style.width = `${r.width}px`;
        box.style.height = `${r.height}px`;
        frag.append(box);
      }
    }
    selLayer.append(frag);
  }
  function scheduleSelection() {
    if (!selFrame) selFrame = requestAnimationFrame(renderSelection);
  }
  document.addEventListener('selectionchange', scheduleSelection);
  window.addEventListener('resize', scheduleSelection, { passive: true });
  // Upgrade to full-detail ink filters when pinch-zoomed on mobile/small viewports.
  if (window.visualViewport) {
    const syncZoomTier = () => {
      root.classList.toggle('ink-zoomed', window.visualViewport.scale >= 1.45);
    };
    window.visualViewport.addEventListener('resize', syncZoomTier, { passive: true });
    syncZoomTier();
  }
  const canvas = document.createElement('canvas');
  const surface = document.createElement('div');
  surface.className = 'paper-surface';
  surface.setAttribute('aria-hidden', 'true');
  let gl;
  try {
    gl = canvas.getContext('webgl', {
      alpha: true, premultipliedAlpha: false, antialias: false, depth: false, stencil: false,
      powerPreference: 'low-power', preserveDrawingBuffer: true
    });
  } catch { return; }
  if (!gl) return;

  const vertexSource = `
    attribute vec2 a_position;
    void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
  `;
  const fragmentSource = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    uniform vec2 u_resolution;
    uniform float u_dark;
    float hash(vec2 p) {
      p = mod(p, 251.0);
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 437.58);
    }
    float noise(vec2 p, vec2 period) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(mod(i, period)), hash(mod(i + vec2(1.0, 0.0), period)), f.x),
                 mix(hash(mod(i + vec2(0.0, 1.0), period)), hash(mod(i + vec2(1.0), period)), f.x), f.y);
    }
    float pulp(vec2 p) {
      return noise(p * 28.0, vec2(28.0)) * 0.6
           + noise(p * 82.0 + 19.0, vec2(82.0)) * 0.3
           + noise(p * 240.0 + 7.0, vec2(240.0)) * 0.1;
    }
    void main() {
      vec2 uv = gl_FragCoord.xy / u_resolution;
      // Seamless, document-anchored uncoated stock, lit from the upper left.
      float grain = hash(mod(floor(uv * 1024.0), 1024.0)) - 0.5;
      float body = pulp(uv) - 0.5;
      float cloud = noise(uv * 5.0 + 13.0, vec2(5.0)) - 0.5;
      vec2 lightStep = vec2(-0.9, 1.2) / 512.0;
      float relief = pulp(uv + lightStep) - pulp(uv - lightStep);
      // Two sparse, crossed fibre populations break up uniform digital noise.
      float longFiber = smoothstep(0.66, 0.88,
        noise(uv * vec2(42.0, 640.0), vec2(42.0, 640.0)));
      float crossFiber = smoothstep(0.70, 0.91,
        noise(uv * vec2(710.0, 56.0) + 17.0, vec2(710.0, 56.0)));
      float fiberMask = noise(uv * 35.0, vec2(35.0));
      float fibers = (longFiber * 0.8 + crossFiber * 0.5) * fiberMask;
      float flecks = smoothstep(0.86, 0.98, hash(floor(uv * 768.0)));
      // Almost-flat stock: retain fine tooth without visible mottling or wrinkles.
      float tone = cloud * 0.002 + body * 0.006 + grain * 0.008
                 + relief * 0.018 + fibers * 0.004 - flecks * 0.002;
      vec3 paper = mix(vec3(247.0, 244.0, 237.0) / 255.0,
                       vec3(28.0, 27.0, 26.0) / 255.0, u_dark);
      // Opaque stock replaces the old nearly invisible translucent overlay.
      // It remains behind all content; text is rendered directly by the browser.
      vec3 warmth = vec3(cloud * 0.0005, 0.0, -cloud * 0.0008);
      vec3 surface = clamp(paper + vec3(tone * mix(1.0, 0.58, u_dark)) + warmth, 0.0, 1.0);
      gl_FragColor = vec4(surface, 1.0);
    }
  `;
  let program, buffer, uniforms, frame = 0;
  function compile(type, source) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('Shader unavailable');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      throw new Error('Paper shader unsupported');
    }
    return shader;
  }
  function initialise() {
    const vertex = compile(gl.VERTEX_SHADER, vertexSource);
    const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
    program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Paper program unsupported');
    gl.useProgram(program);
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    uniforms = Object.fromEntries(['resolution', 'dark'].map(name => [name, gl.getUniformLocation(program, 'u_' + name)]));
  }
  function draw() {
    frame = 0;
    if (gl.isContextLost()) return;
    const w = 1024, h = 1024;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    gl.useProgram(program);
    gl.uniform2f(uniforms.resolution, w, h);
    gl.uniform1f(uniforms.dark, root.dataset.theme === 'dark' ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    surface.style.backgroundImage = 'url(' + canvas.toDataURL('image/png') + ')';
  }
  function schedule() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
  }
  try { initialise(); } catch { return; }
  document.body.append(surface);
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    cancelAnimationFrame(frame); frame = 0;
  });
  canvas.addEventListener('webglcontextrestored', () => {
    try { initialise(); schedule(); } catch { /* Keep the previously baked tile. */ }
  });
  new MutationObserver(schedule).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  document.addEventListener('visibilitychange', schedule);
  schedule();
})();
