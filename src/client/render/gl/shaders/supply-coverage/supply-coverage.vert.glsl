#version 300 es
precision highp float;

// Nekonečný režim: jeden instancovaný čtverec na zdroj zásobování (hlavní
// město, město, přístav, továrna) nebo na oblast, které hrozí odtržení.
// Čtverec pokrývá kruh daného poloměru; fragment shader ho ořízne na kruh
// a nechá jen dlaždice místního hráče. Viz SupplyCoveragePass.

layout(location = 0) in vec2 aCorner;  // roh jednotkového čtverce, [0,1]²
layout(location = 1) in vec4 aDisk;    // (tileX, tileY, poloměr, druh: 0 zdroj, 1 riziko)

uniform vec2 uMapSize;

flat out vec3 vDisk;
flat out float vKind;

void main() {
  vDisk = aDisk.xyz;
  vKind = aDisk.w;
  // Okraj o jednu dlaždici, aby se vykreslily i dlaždice přesně na poloměru.
  vec2 tilePos = aDisk.xy + (aCorner * 2.0 - 1.0) * (aDisk.z + 1.0);
  vec2 ndc = (tilePos / uMapSize) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
}
