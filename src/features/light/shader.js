export const VERTEX = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';

/** Rings of light seen through diagonal slats. Each slat bends the rays, so the rings break into steps. */
export const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform vec2 source;
uniform float time;
uniform float pulse;
uniform float strength;
uniform vec3 colors[3];

const float SLATS = 7.0;

void main() {
  vec2 p = (gl_FragCoord.xy - size * source) / min(size.x, size.y);
  vec2 across = vec2(0.7071, 0.7071);
  float slat = dot(p, across) * SLATS;
  float inside = fract(slat);
  float order = floor(slat);

  vec2 bent = p + across * (inside - 0.5) * 0.17;
  bent += vec2(across.y, -across.x) * sin(order * 1.7 + time * 0.11) * 0.09;
  float radius = length(bent * vec2(1.0, 1.25));

  vec3 light = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float shift = float(i) * 0.055;
    float wave = sin((radius - shift) * 7.5 - time * 0.32 + sin(order * 0.9) * 0.35);
    float ray = 0.05 / (abs(wave) + 0.055);
    light += colors[i] * (ray * ray + ray * 0.16);
  }

  float front = pulse * 1.9;
  float ring = exp(-pow((radius - front) * 6.0, 2.0)) * (1.0 - pulse) * smoothstep(0.0, 0.12, pulse);
  light += (colors[0] + colors[2]) * ring * 0.32;

  float fade = exp(-radius * radius * 1.5);
  float edge = mix(0.35, 1.0, smoothstep(0.0, 0.35, inside)) * smoothstep(1.0, 0.93, inside);
  float calm = mix(0.3, 1.0, smoothstep(0.05, 0.6, gl_FragCoord.x / size.x)); // the text stands on the left
  light *= fade * edge * calm * strength;
  light = 1.0 - exp(-light);
  gl_FragColor = vec4(light, max(light.r, max(light.g, light.b)));
}`;
