export const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uStage;
uniform float uIntro;
uniform float uPixelRatio;
uniform float uSize;
uniform vec3 uMouse;
uniform float uMouseStrength;
uniform vec3 uPalette[3];
uniform vec3 uClusterColors[7];

attribute vec3 aT1;
attribute vec3 aT2;
attribute vec3 aT3;
attribute vec3 aT4;
attribute vec4 aRand;
attribute float aCluster;

varying vec3 vColor;
varying float vAlpha;

const float TAU = 6.2831853;

vec3 targetAt(float i) {
  if (i < 0.5) return position;
  if (i < 1.5) return aT1;
  if (i < 2.5) return aT2;
  if (i < 3.5) return aT3;
  if (i < 4.5) return aT4;
  return position;
}

void main() {
  float s = clamp(uStage, 0.0, 5.0);
  float i0 = floor(s);
  float f = s - i0;

  // Each point leaves a little later than its neighbours, so shapes dissolve and re-form.
  float k = clamp((f - aRand.x * 0.35) / 0.65, 0.0, 1.0);
  k = k * k * (3.0 - 2.0 * k);
  vec3 p = mix(targetAt(i0), targetAt(min(i0 + 1.0, 5.0)), k);

  float swirl = sin(k * 3.14159265);
  p += vec3(
    sin(p.y * 2.1 + uTime * 0.8 + aRand.y * TAU),
    sin(p.z * 1.7 + uTime * 0.7 + aRand.z * TAU),
    sin(p.x * 1.9 + uTime * 0.9 + aRand.w * TAU)
  ) * swirl * 0.38;

  p += vec3(sin(uTime * 0.6 + aRand.y * TAU), cos(uTime * 0.5 + aRand.z * TAU), sin(uTime * 0.55 + aRand.x * TAU)) * 0.012;

  // The sphere "speaks": ripples whose strength rises and falls like a voice.
  float sphereW = max(1.0 - smoothstep(0.0, 0.6, s), smoothstep(4.4, 5.0, s));
  vec3 n = normalize(p + vec3(1e-5));
  float talk = 0.55 + 0.45 * sin(uTime * 1.9) * sin(uTime * 0.73 + 1.3);
  float ripple = 0.5 * sin(n.y * 9.0 - uTime * 3.2) + 0.5 * sin(atan(n.z, n.x) * 5.0 + uTime * 1.4);
  p += n * ripple * 0.1 * talk * sphereW;

  // Page load: points fall in from far away.
  vec3 dir = normalize(aRand.xyz * 2.0 - 1.0 + vec3(1e-4));
  vec3 start = dir * (6.0 + aRand.w * 6.0);
  float ik = clamp((uIntro - aRand.y * 0.3) / 0.7, 0.0, 1.0);
  ik = 1.0 - pow(1.0 - ik, 3.0);
  p = mix(start, p, ik);

  vec4 world = modelMatrix * vec4(p, 1.0);
  vec2 dm = world.xy - uMouse.xy;
  float push = (1.0 - smoothstep(0.0, 1.1, length(dm))) * uMouseStrength;
  world.xy += normalize(dm + vec2(1e-4)) * push * 0.42;

  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;

  // Depth cue: the near side of each shape glows, the far side recedes.
  float nearness = 1.0 - clamp((-mv.z - 5.8) / 3.4, 0.0, 1.0);

  float size = uSize * (0.55 + aRand.z * 0.9) * mix(0.7, 1.3, nearness);
  if (aRand.z > 0.985) size *= 2.4;
  gl_PointSize = size * uPixelRatio * (6.0 / -mv.z);

  float t = aRand.w;
  vec3 base = t < 0.55 ? mix(uPalette[0], uPalette[1], t / 0.55) : mix(uPalette[1], uPalette[2], (t - 0.55) / 0.45);
  float cw = 1.0 - clamp(abs(s - 1.0) * 1.4, 0.0, 1.0);
  vec3 topic = uClusterColors[int(aCluster + 0.5)];
  vColor = mix(base, topic, cw * 0.85);
  float twinkle = 0.78 + 0.22 * sin(uTime * (1.2 + aRand.x * 2.2) + aRand.w * TAU);
  vAlpha = (0.45 + 0.55 * aRand.y) * (0.35 + 0.65 * ik) * mix(0.25, 1.2, nearness) * twinkle;
}
`;

export const fragmentShader = /* glsl */ `
uniform float uOpacity;
varying vec3 vColor;
varying float vAlpha;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float a = 1.0 - smoothstep(0.0, 0.5, d);
  gl_FragColor = vec4(vColor, a * a * vAlpha * uOpacity);
}
`;
