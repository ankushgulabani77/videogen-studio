// src/components/shaders/presets.ts

// Neon scanline + subtle bloom — good for "Nobel" / reveal beats
export const SCANLINE_BLOOM = `
precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
varying vec2 v_uv;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453123); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(
    mix(hash(i+vec2(0.0,0.0)), hash(i+vec2(1.0,0.0)), u.x),
    mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 uv = v_uv;
  float scan = 0.08 * sin(uv.y * u_resolution.y * 3.14159);
  float n = noise(uv * 4.0 + u_time * 0.6);
  float glow = smoothstep(0.7, 1.0, n);
  vec3 base = vec3(0.05, 0.08, 0.12) + glow * vec3(0.10, 0.6, 0.52);
  base += vec3(0.03) * scan;
  gl_FragColor = vec4(base, 0.35);
}
`;

// Liquid ripple tension — good for "blindfold" / legal wall / AI-wall beats
export const LIQUID_RIPPLE = `
precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
varying vec2 v_uv;

void main() {
  vec2 uv = v_uv;
  vec2 c = uv - 0.5;
  float r = length(c);
  float waves = sin(12.0 * r - u_time * 4.0);
  float mask  = smoothstep(0.45, 0.2, r + 0.05 * waves);
  vec3 col = mix(vec3(0.02,0.04,0.08), vec3(0.10,0.65,0.58), mask);
  gl_FragColor = vec4(col, 0.35);
}
`;
