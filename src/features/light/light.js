import { pickPalette, SPECTRUM } from './palette.js';
import { FRAGMENT, VERTEX } from './shader.js';

const FRAME_MS = 1000 / 30; // the light is slow, 30 frames are enough
const PULSE_MS = 2200;
const RECOLOR_MS = 1400;
const SAMPLE = 32; // side of the small copy that gives the colours
const STILL_TIME = 14; // the frame shown when motion is reduced

/** Rays of light behind the page. Without WebGL the CSS gradient in light.css stays. */
export function createLight(canvas) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return { recolor: () => SPECTRUM, render() {} };

  let uniforms;
  let from = SPECTRUM;
  let to = SPECTRUM;
  let changedAt = -Infinity;
  let pulseAt = -Infinity;
  let drawnAt = 0;
  let frame = 0;

  function build() {
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Light is off:', gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, 'p');
    gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
    uniforms = Object.fromEntries(['size', 'source', 'time', 'pulse', 'strength', 'colors'].map((name) => [name, gl.getUniformLocation(program, name)]));
    document.documentElement.classList.add('has-light');
  }

  function currentColors(now) {
    const progress = reduced.matches ? 1 : Math.min(1, (now - changedAt) / RECOLOR_MS);
    return to.map((color, i) => color.map((value, channel) => from[i][channel] + (value - from[i][channel]) * progress));
  }

  function draw(now) {
    if (!uniforms) return;
    const isWide = innerWidth > 860;
    const pulse = reduced.matches ? 0 : (now - pulseAt) / PULSE_MS;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniforms.size, canvas.width, canvas.height);
    gl.uniform2f(uniforms.source, isWide ? 0.7 : 0.62, isWide ? 0.8 : 0.86);
    gl.uniform1f(uniforms.time, reduced.matches ? STILL_TIME : STILL_TIME + now / 1000);
    gl.uniform1f(uniforms.pulse, pulse < 1 ? pulse : 0);
    gl.uniform1f(uniforms.strength, parseFloat(getComputedStyle(canvas).getPropertyValue('--light-strength')) || 1);
    gl.uniform3fv(uniforms.colors, currentColors(now).flat());
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function loop(now) {
    frame = requestAnimationFrame(loop);
    if (now - drawnAt < FRAME_MS - 2) return;
    drawnAt = now;
    draw(now);
  }

  function start() {
    cancelAnimationFrame(frame);
    if (reduced.matches) draw(performance.now());
    else if (!document.hidden) frame = requestAnimationFrame(loop);
  }

  function resize() {
    // Soft light needs no more pixels; this keeps phones cool.
    const scale = Math.min(1, 1100 / Math.max(innerWidth, innerHeight));
    canvas.width = Math.round(innerWidth * scale);
    canvas.height = Math.round(innerHeight * scale);
    draw(performance.now());
  }

  function samplePixels(image) {
    const copy = document.createElement('canvas');
    copy.width = copy.height = SAMPLE;
    const context = copy.getContext('2d', { willReadFrequently: true });
    context.drawImage(image, 0, 0, SAMPLE, SAMPLE);
    return context.getImageData(0, 0, SAMPLE, SAMPLE).data;
  }

  build();
  resize();
  start();
  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', start);
  reduced.addEventListener('change', start);
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    cancelAnimationFrame(frame);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    build();
    start();
  });

  return {
    /** The light takes the colours of the picture and sends one wave. Returns the three colours. */
    recolor(image) {
      const now = performance.now();
      from = currentColors(now);
      try {
        to = pickPalette(samplePixels(image));
      } catch {
        to = SPECTRUM; // the browser may forbid reading some SVG files
      }
      changedAt = now;
      pulseAt = now;
      if (reduced.matches) draw(now);
      return to;
    },
    render() {
      draw(performance.now());
    },
  };
}
