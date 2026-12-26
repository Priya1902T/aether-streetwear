export const garmentVertex = /* glsl */ `
  uniform float uTime;
  uniform float uWind;
  uniform float uCurve;
  varying vec2 vUv;
  varying vec3 vNormalV;

  float cloth(vec2 p) {
    // The shoulders stay almost still; the hem moves most, like hung fabric.
    float hang = 0.25 + 0.75 * smoothstep(0.05, 0.9, 1.0 - p.y);
    float waves = sin(p.x * 7.0 + uTime * 1.5) * 0.6 + sin(p.y * 9.0 - uTime * 1.9 + p.x * 3.0) * 0.4;
    return sin(p.x * 3.14159) * sin(p.y * 3.14159) * uCurve + waves * uWind * hang * 0.5;
  }

  void main() {
    vUv = uv;
    float e = 0.02;
    float z = cloth(uv);
    float dx = (cloth(uv + vec2(e, 0.0)) - z) / e;
    float dy = (cloth(uv + vec2(0.0, e)) - z) / (e * 1.17);
    vNormalV = normalize(normalMatrix * vec3(-dx, -dy, 1.0));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy, z, 1.0);
  }
`;

export const garmentFragment = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec3 uTintA;
  uniform vec3 uTintB;
  uniform float uMixA;
  uniform float uMixB;
  uniform float uWipe;
  uniform float uOpacity;
  uniform float uTime;
  uniform vec3 uRim;
  varying vec2 vUv;
  varying vec3 vNormalV;

  vec3 recolor(vec3 base, vec3 tint, float amount) {
    float light = pow(dot(base, vec3(0.2126, 0.7152, 0.0722)), 0.4545);
    // Keep the photographed lime lining, piping and star.
    float lime = smoothstep(0.04, 0.16, base.g - base.r) * smoothstep(0.08, 0.25, base.g);
    vec3 dyed = tint * (0.22 + 3.2 * light) + vec3(pow(light, 3.0) * 0.2);
    return mix(base, mix(dyed, base, lime), amount);
  }

  void main() {
    vec4 texel = texture2D(uTexture, vUv);
    if (texel.a < 0.01) discard;

    // Colour changes sweep upwards with a soft, uneven edge.
    float edge = vUv.y + sin(vUv.x * 11.0 + uTime * 2.0) * 0.03;
    float swept = 1.0 - smoothstep(uWipe * 1.3 - 0.18, uWipe * 1.3 - 0.04, edge);
    vec3 color = mix(recolor(texel.rgb, uTintA, uMixA), recolor(texel.rgb, uTintB, uMixB), swept);

    vec3 n = normalize(vNormalV);
    float key = max(dot(n, normalize(vec3(-0.6, 0.5, 0.65))), 0.0);
    color *= 0.72 + 0.45 * key;
    color += uRim * pow(1.0 - clamp(abs(n.z), 0.0, 1.0), 3.0) * 0.08;

    gl_FragColor = vec4(color, texel.a * uOpacity);
    #include <colorspace_fragment>
  }
`;

export const dustVertex = /* glsl */ `
  uniform float uTime;
  uniform float uDrift;
  uniform float uPixelRatio;
  attribute float aSize;
  varying float vFade;
  void main() {
    vec3 p = position;
    p.y = mod(p.y + uDrift + uTime * 0.04 * aSize + 4.0, 8.0) - 4.0;
    p.x += sin(uTime * 0.2 + p.y * 2.0) * 0.08;
    vec4 view = modelViewMatrix * vec4(p, 1.0);
    vFade = smoothstep(0.4, 1.5, -view.z) * (1.0 - smoothstep(6.0, 13.0, -view.z));
    gl_PointSize = aSize * uPixelRatio * 7.0 / -view.z;
    gl_Position = projectionMatrix * view;
  }
`;

export const dustFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vFade;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.1, d) * vFade * 0.45);
    #include <colorspace_fragment>
  }
`;
