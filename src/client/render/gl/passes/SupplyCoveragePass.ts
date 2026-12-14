/**
 * SupplyCoveragePass — nekonečný režim: kde má místní hráč zásobování a kde
 * mu hrozí odtržení. Stejný princip jako DefenseCoveragePass: každý zdroj
 * zásobování (hlavní město, město, přístav, továrna) a každá ohlášená oblast
 * odtržení se razítkuje jako instancovaný kruh do RG8 textury v rozlišení
 * mapy, jen na dlaždice místního hráče:
 *
 *   R = 1, když je dlaždice v dosahu některého zdroje (zásobená),
 *   G = 1, když leží v oblasti, která se při příští krizi odtrhne.
 *
 * TerritoryPass texturu čte a vlastní nezásobené území šrafuje, ohrožené
 * oblasti barví sytě červeně. Výsledek závisí na vlastnictví dlaždic, takže
 * se při změně území přepočítají jen dotčené bloky (jako u obrany).
 *
 * Exit GL state: default framebuffer bound; viewport at map size; scissor test
 * and blending disabled.
 */

import { DynamicInstanceBuffer } from "../DynamicBuffer";
import supplyFragSrc from "../shaders/supply-coverage/supply-coverage.frag.glsl?raw";
import supplyVertSrc from "../shaders/supply-coverage/supply-coverage.vert.glsl?raw";
import { createProgram, createTexture2D, shaderSrc } from "../utils/GlUtils";
import { TILE_DEFINES } from "../utils/TileCodec";

/** Kruh na mapě v dlaždicích. */
export interface SupplyDisk {
  x: number;
  y: number;
  radius: number;
}

/** Domovský stát místního hráče: jeho pole jsou zásobená vždy. */
export interface SupplyCore {
  /**
   * Příznaky pro každé pole: bit 1 = domovský stát místního hráče,
   * bit 2 = nerostné ložisko.
   */
  raster: Uint8Array;
  /** Domovský stát (0 = žádný; pak se bit 1 nečte). */
  country: number;
}

export const OVERLAY_CORE = 1;
export const OVERLAY_DEPOSIT = 2;
export const OVERLAY_ROAD = 4;

/** Per-instance data (4 floats): tileX, tileY, radius, kind (0 zdroj, 1 riziko). */
const FLOATS_PER_INSTANCE = 4;

/** Velikost bloku pro částečné přepočty (jako DefenseCoveragePass). */
const BLOCK = 128;

export class SupplyCoveragePass {
  private gl: WebGL2RenderingContext;
  private mapW: number;
  private mapH: number;
  private tileTex: WebGLTexture;

  private program: WebGLProgram;
  private uMapSize: WebGLUniformLocation;
  private uOwner: WebGLUniformLocation;

  private coverageTex: WebGLTexture;
  private fbo: WebGLFramebuffer;

  private quadBuf: WebGLBuffer;
  private vao: WebGLVertexArrayObject;
  private instanceBuf: DynamicInstanceBuffer;
  private count = 0;
  private owner = 0;

  private blocksX: number;
  private blocksY: number;
  private fullDirty = true;
  private dirtyBlock: Uint8Array;
  private dirtyList: number[] = [];
  private fullFallback: number;

  constructor(
    gl: WebGL2RenderingContext,
    mapW: number,
    mapH: number,
    tileTex: WebGLTexture,
  ) {
    this.gl = gl;
    this.mapW = mapW;
    this.mapH = mapH;
    this.tileTex = tileTex;

    this.blocksX = Math.ceil(mapW / BLOCK);
    this.blocksY = Math.ceil(mapH / BLOCK);
    this.dirtyBlock = new Uint8Array(this.blocksX * this.blocksY);
    this.fullFallback = Math.floor((this.blocksX * this.blocksY) / 2);

    this.program = createProgram(
      gl,
      supplyVertSrc,
      shaderSrc(supplyFragSrc, { OWNER_MASK: TILE_DEFINES.OWNER_MASK }),
      "SupplyCoveragePass",
    );
    this.uMapSize = gl.getUniformLocation(this.program, "uMapSize")!;
    this.uOwner = gl.getUniformLocation(this.program, "uOwner")!;

    gl.useProgram(this.program);
    gl.uniform1i(gl.getUniformLocation(this.program, "uTileTex"), 0);

    this.coverageTex = createTexture2D(gl, {
      width: mapW,
      height: mapH,
      internalFormat: gl.RG8,
      format: gl.RG,
      type: gl.UNSIGNED_BYTE,
      data: null,
      filter: gl.NEAREST,
    });
    this.fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      this.coverageTex,
      0,
    );
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    this.quadBuf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([0, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1]),
      gl.STATIC_DRAW,
    );

    const instGlBuf = gl.createBuffer()!;
    this.instanceBuf = new DynamicInstanceBuffer(
      gl,
      instGlBuf,
      64,
      FLOATS_PER_INSTANCE,
    );
    this.vao = gl.createVertexArray()!;
    gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuf);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, instGlBuf);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, FLOATS_PER_INSTANCE * 4, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.bindVertexArray(null);
  }

  /**
   * Nahradí zdroje zásobování a ohrožené oblasti místního hráče. Bez hráče
   * (owner 0) zůstane textura prázdná.
   */
  update(
    owner: number,
    sources: readonly SupplyDisk[],
    risks: readonly SupplyDisk[],
  ): void {
    this.owner = owner;
    const n = owner === 0 ? 0 : sources.length + risks.length;
    this.count = n;
    this.instanceBuf.ensureCapacity(n);
    const f = this.instanceBuf.float32;
    let off = 0;
    if (n > 0) {
      for (const [list, kind] of [
        [sources, 0],
        [risks, 1],
      ] as const) {
        for (const d of list) {
          f[off] = d.x;
          f[off + 1] = d.y;
          f[off + 2] = d.radius;
          f[off + 3] = kind;
          off += FLOATS_PER_INSTANCE;
        }
      }
      const gl = this.gl;
      gl.bindBuffer(gl.ARRAY_BUFFER, this.instanceBuf.buffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, f, 0, off);
    }
    this.fullDirty = true;
  }

  /** Dlaždice změnila vlastníka: přepočítat její blok. */
  markTileDirty(x: number, y: number): void {
    if (this.count === 0) return;
    const b = ((y / BLOCK) | 0) * this.blocksX + ((x / BLOCK) | 0);
    if (this.dirtyBlock[b] === 0) {
      this.dirtyBlock[b] = 1;
      this.dirtyList.push(b);
    }
  }

  markDirty(): void {
    this.fullDirty = true;
  }

  /** RG8: R = zásobená dlaždice místního hráče, G = hrozí odtržení. */
  getCoverageTex(): WebGLTexture {
    return this.coverageTex;
  }

  draw(): void {
    if (!this.fullDirty && this.dirtyList.length === 0) return;
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.viewport(0, 0, this.mapW, this.mapH);
    gl.clearColor(0, 0, 0, 0);

    if (this.count === 0) {
      gl.disable(gl.SCISSOR_TEST);
      gl.clear(gl.COLOR_BUFFER_BIT);
    } else {
      gl.useProgram(this.program);
      gl.uniform2f(this.uMapSize, this.mapW, this.mapH);
      gl.uniform1ui(this.uOwner, this.owner);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.tileTex);
      gl.bindVertexArray(this.vao);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);

      if (this.fullDirty || this.dirtyList.length > this.fullFallback) {
        gl.disable(gl.SCISSOR_TEST);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, this.count);
      } else {
        gl.enable(gl.SCISSOR_TEST);
        for (const b of this.dirtyList) {
          const bx = (b % this.blocksX) * BLOCK;
          const by = ((b / this.blocksX) | 0) * BLOCK;
          gl.scissor(
            bx,
            by,
            Math.min(BLOCK, this.mapW - bx),
            Math.min(BLOCK, this.mapH - by),
          );
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, this.count);
        }
        gl.disable(gl.SCISSOR_TEST);
      }
      gl.disable(gl.BLEND);
      gl.bindVertexArray(null);
    }

    for (const b of this.dirtyList) this.dirtyBlock[b] = 0;
    this.dirtyList.length = 0;
    this.fullDirty = false;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  dispose(): void {
    const gl = this.gl;
    gl.deleteProgram(this.program);
    gl.deleteTexture(this.coverageTex);
    gl.deleteFramebuffer(this.fbo);
    gl.deleteBuffer(this.quadBuf);
    gl.deleteVertexArray(this.vao);
    this.instanceBuf.dispose();
  }
}
