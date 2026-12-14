// Nástroj tažením na mapě (nekonečný režim): průhledná vrstva nad mapou,
// která zachytí jedno tažení myší nebo prstem a nakreslí přitom čáru.
// Kolečko myši se předává mapě, takže jde dál přibližovat. Esc nebo pravé
// tlačítko nástroj zruší.

export interface DragLineOptions {
  /** Barva čáry (CSS). */
  color: string;
  /** Popisek u kurzoru podle délky tahu v obrazovkových bodech. */
  label: (fromX: number, fromY: number, toX: number, toY: number) => string;
  /** Hotové tažení (obrazovkové souřadnice). */
  onDone: (fromX: number, fromY: number, toX: number, toY: number) => void;
  /** Zrušeno (Esc, pravé tlačítko). */
  onCancel: () => void;
}

const SVG_NS = "http://www.w3.org/2000/svg";

export class DragLineTool {
  private root: HTMLDivElement | null = null;
  private line: SVGLineElement | null = null;
  private tag: HTMLDivElement | null = null;
  private start: { x: number; y: number } | null = null;

  constructor(private opts: DragLineOptions) {}

  isOpen(): boolean {
    return this.root !== null;
  }

  open(): void {
    if (this.root !== null) return;
    const root = document.createElement("div");
    root.dataset.dragTool = "";
    root.style.cssText =
      "position:fixed;inset:0;z-index:30;cursor:crosshair;touch-action:none";
    const svgEl = document.createElementNS(SVG_NS, "svg");
    svgEl.setAttribute("width", "100%");
    svgEl.setAttribute("height", "100%");
    svgEl.style.cssText = "position:absolute;inset:0;pointer-events:none";
    const line = document.createElementNS(SVG_NS, "line");
    line.setAttribute("stroke", this.opts.color);
    line.setAttribute("stroke-width", "5");
    line.setAttribute("stroke-linecap", "round");
    line.setAttribute("stroke-dasharray", "10 7");
    line.style.display = "none";
    svgEl.appendChild(line);
    root.appendChild(svgEl);
    const tag = document.createElement("div");
    tag.style.cssText =
      "position:absolute;display:none;padding:2px 8px;border-radius:6px;" +
      "background:rgba(2,6,23,.9);color:#fff;font:600 12px sans-serif;" +
      "pointer-events:none;white-space:nowrap;border:1px solid rgba(252,211,77,.5)";
    root.appendChild(tag);

    root.addEventListener("pointerdown", this.onDown);
    root.addEventListener("pointermove", this.onMove);
    root.addEventListener("pointerup", this.onUp);
    root.addEventListener("contextmenu", this.onContext);
    root.addEventListener("wheel", this.onWheel, { passive: false });
    window.addEventListener("keydown", this.onKey);
    document.body.appendChild(root);
    this.root = root;
    this.line = line;
    this.tag = tag;
  }

  close(): void {
    if (this.root === null) return;
    window.removeEventListener("keydown", this.onKey);
    this.root.remove();
    this.root = null;
    this.line = null;
    this.tag = null;
    this.start = null;
  }

  private onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    this.start = { x: e.clientX, y: e.clientY };
    this.root?.setPointerCapture(e.pointerId);
    this.draw(e.clientX, e.clientY);
  };

  private onMove = (e: PointerEvent) => {
    if (this.start !== null) this.draw(e.clientX, e.clientY);
  };

  private onUp = (e: PointerEvent) => {
    const s = this.start;
    if (s === null) return;
    this.start = null;
    const moved = Math.hypot(e.clientX - s.x, e.clientY - s.y);
    if (moved < 6) {
      if (this.line) this.line.style.display = "none";
      if (this.tag) this.tag.style.display = "none";
      return;
    }
    const done = this.opts.onDone;
    this.close();
    done(s.x, s.y, e.clientX, e.clientY);
  };

  private onContext = (e: Event) => {
    e.preventDefault();
    this.cancel();
  };

  private onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") this.cancel();
  };

  /** Přiblížení dál funguje: kolečko se pošle mapě pod vrstvou. */
  private onWheel = (e: WheelEvent) => {
    e.preventDefault();
    const root = this.root;
    if (root === null) return;
    root.style.pointerEvents = "none";
    const below = document.elementFromPoint(e.clientX, e.clientY);
    root.style.pointerEvents = "";
    below?.dispatchEvent(new WheelEvent("wheel", e));
  };

  private cancel(): void {
    const cancel = this.opts.onCancel;
    this.close();
    cancel();
  }

  private draw(x: number, y: number): void {
    const s = this.start;
    if (s === null || this.line === null || this.tag === null) return;
    this.line.style.display = "";
    this.line.setAttribute("x1", String(s.x));
    this.line.setAttribute("y1", String(s.y));
    this.line.setAttribute("x2", String(x));
    this.line.setAttribute("y2", String(y));
    this.tag.style.display = "";
    this.tag.style.left = `${x + 14}px`;
    this.tag.style.top = `${y + 14}px`;
    this.tag.textContent = this.opts.label(s.x, s.y, x, y);
  }
}
