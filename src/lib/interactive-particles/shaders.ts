/** GLSL for Codrops interactive-particles (snoise replaced with procedural noise). */
export const particleVertexShader = /* glsl */ `#version 300 es
precision highp float;

in vec3 position;
in vec2 uv;
in float pindex;
in vec3 offset;
in float angle;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

uniform float uTime;
uniform float uRandom;
uniform float uDepth;
uniform float uSize;
uniform vec2 uTextureSize;
uniform sampler2D uTexture;
uniform sampler2D uTouch;

out vec2 vPUv;
out vec2 vUv;

float random(float n) {
  return fract(sin(n) * 43758.5453123);
}

float cheapNoise(vec2 p) {
  return sin(p.x * 12.9898 + p.y * 78.233) * 43758.5453;
}

void main() {
  vUv = uv;

  vec2 puv = offset.xy / uTextureSize;
  vPUv = puv;

  vec4 colA = texture(uTexture, puv);
  float grey = colA.r * 0.21 + colA.g * 0.71 + colA.b * 0.07;

  vec3 displaced = offset;
  displaced.xy += vec2(random(pindex) - 0.5, random(offset.x + pindex) - 0.5) * uRandom;
  float rndz = random(pindex) + fract(cheapNoise(vec2(pindex * 0.1, uTime * 0.1)));
  displaced.z += rndz * (random(pindex) * 2.0 * uDepth);
  displaced.xy -= uTextureSize * 0.5;

  float t = texture(uTouch, puv).r;
  displaced.z += t * 20.0 * rndz;
  displaced.x += cos(angle) * t * 20.0 * rndz;
  displaced.y += sin(angle) * t * 20.0 * rndz;

  float psize = (sin(uTime + pindex * 0.5) * 0.5 + 2.0);
  psize *= max(grey, 0.2);
  psize *= uSize;

  vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
  mvPosition.xyz += position * psize;
  gl_Position = projectionMatrix * mvPosition;
}
`;

export const particleFragmentShader = /* glsl */ `#version 300 es
precision highp float;

uniform sampler2D uTexture;
uniform vec3 uTint;

in vec2 vPUv;
in vec2 vUv;

out vec4 fragColor;

void main() {
  vec2 puv = vPUv;

  vec4 colA = texture(uTexture, puv);
  float grey = colA.r * 0.21 + colA.g * 0.71 + colA.b * 0.07;
  float lum = clamp(max(grey, 0.28), 0.0, 1.0);

  float border = 0.32;
  float radius = 0.5;
  float dist = radius - distance(vUv, vec2(0.5));
  float alpha = smoothstep(0.0, border, dist);

  fragColor = vec4(uTint * (lum * 1.45), alpha * 0.98);
}
`;