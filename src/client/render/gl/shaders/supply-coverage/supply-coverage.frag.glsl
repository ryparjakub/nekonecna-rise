#version 300 es
precision highp float;
precision highp usampler2D;

// Zapíše do RG textury: R = dlaždice je v dosahu zásobování, G = dlaždice
// leží v oblasti, která se odtrhne. Jen na území místního hráče. Kruhy se
// sčítají (blend ONE, ONE), takže překryvy dávají sjednocení.

uniform usampler2D uTileTex;  // R16UI — stav dlaždice
uniform vec2 uMapSize;
uniform uint uOwner;          // smallID místního hráče

flat in vec3 vDisk;
flat in float vKind;

out vec4 fragColor;

void main() {
  ivec2 tc = ivec2(gl_FragCoord.xy);
  if (tc.x >= int(uMapSize.x) || tc.y >= int(uMapSize.y)) discard;

  float dx = float(tc.x) - vDisk.x;
  float dy = float(tc.y) - vDisk.y;
  if (dx * dx + dy * dy > vDisk.z * vDisk.z) discard;

  uint owner = texelFetch(uTileTex, tc, 0).r & uint(OWNER_MASK);
  if (owner != uOwner) discard;

  fragColor = vKind > 0.5 ? vec4(0.0, 1.0, 0.0, 0.0) : vec4(1.0, 0.0, 0.0, 0.0);
}
