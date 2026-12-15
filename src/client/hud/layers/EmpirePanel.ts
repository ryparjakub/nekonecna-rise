// Panel nekonečného režimu. Herně, ne textem: nahoře éra, HDP a pořadí,
// pod tím tři kulaté ukazatele zásobování → nepokoje ← správa se šipkami,
// které sílí a červenají podle toho, kolik příčina přidává. Čísla a rozpad
// jsou v nápovědě po najetí myší. Klik na zásobování zapne/vypne šrafování
// nezásobeného území, klik na nepokoje skočí na ohroženou oblast, klik na
// správu otevře výzkum. Pod ukazateli ikonová tlačítka: uklidnit, ohrožené
// oblasti a strom výzkumu (překryvné okno s ikonami místo seznamu).
// Ukazuje se jen ve hře s gameConfig.endless.

import {
  EndlessPlayerView,
  eraKey,
  RESEARCH_BRANCHES,
  RESEARCH_IDS,
  ResearchBranch,
  ResearchId,
} from "@openfront/engine-api/game/Endless";
import { PlayerType } from "@openfront/engine-api/game/GameTypes";
import {
  adminCapacity,
  calmUnrestCost,
  ENDLESS,
  eraThreshold,
  garrisonRequired,
  garrisonStrength,
  garrisonTroops,
  garrisonUpkeepPerMinute,
  roadCost,
  researchBonus,
  researchItem,
  researchTicks,
  UNREST_EVALS_PER_MINUTE,
  unrestRates,
} from "@openfront/engine-lib/configuration/EndlessRules";
import { renderNumber, renderTroops } from "@openfront/engine-lib/Format";
import { EventBus } from "@openfront/shared/EventBus";
import { html, LitElement, nothing, svg } from "lit";
import { customElement, state } from "lit/decorators.js";
import "../../components/OfIcon";
import { Controller } from "../../Controller";
import { GoToPositionEvent, TransformHandler } from "../../TransformHandler";
import {
  SendCalmUnrestIntentEvent,
  SendDragToolIntentEvent,
  SendGarrisonIntentEvent,
  SendResearchIntentEvent,
} from "../../Transport";
import { renderDuration, translateText } from "../../Utils";
import { GameView, PlayerView } from "../../view";
import { DragLineTool } from "../DragLineTool";
import { EndlessIconName, icon } from "../EndlessIcons";
import { introSeen, showIntro } from "../EndlessIntro";
import { renderGoalRow, updateEventCard } from "../StewardshipUI";
import { supplyLens } from "../SupplyLens";

type DragTool = "fortify" | "road";

const TICKS_PER_SECOND = 10;

/** Výzkumy, jejichž bonus snižuje cenu (ukazují se se znaménkem minus). */
const REDUCING: ReadonlySet<ResearchId> = new Set(["engineering"]);

const RESEARCH_ICON: Record<ResearchId, EndlessIconName> = {
  conscription: "conscription",
  drill: "drill",
  fortification: "fortification",
  territorialDefense: "territorialDefense",
  logistics: "logistics",
  engineering: "engineering",
  taxation: "taxation",
  administration: "admin",
};

const BRANCH_ICON: Record<ResearchBranch, EndlessIconName> = {
  army: "war",
  defense: "territorialDefense",
  supply: "supply",
  economy: "growth",
};

/** Barvy ukazatelů (hex kvůli SVG). */
const GOOD = "#22c55e";
const WARN = "#fbbf24";
const BAD = "#ef4444";

const gold = (size = 12) =>
  html`<of-icon
    name="gold"
    .size=${size}
    class="inline-block align-[-2px]"
  ></of-icon>`;

@customElement("empire-panel")
export class EmpirePanel extends LitElement implements Controller {
  public game: GameView;
  public eventBus: EventBus;
  public transformHandler: TransformHandler;

  @state() private visible = false;
  @state() private treeOpen = false;
  @state() private garrisonOpen = false;
  /** Právě zapnutý nástroj tažením na mapě. */
  @state() private activeTool: DragTool | null = null;
  private dragTool: DragLineTool | null = null;
  /** Zvyšuje se při každém ticku, aby se panel překreslil. */
  @state() private revision = 0;
  /** Která ohrožená oblast se ukáže příštím kliknutím. */
  private nextRisk = 0;

  createRenderRoot() {
    return this; // Tailwind
  }

  init() {
    this.visible = this.game?.config()?.gameConfig()?.endless === true;
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.treeOpen) this.treeOpen = false;
    });
  }

  getTickIntervalMs() {
    return 500;
  }

  tick() {
    if (!this.visible) return;
    this.revision++;
    // Úvod jednou na začátku první hry (po výběru státu).
    if (!this.introChecked && !this.game.inSpawnPhase()) {
      this.introChecked = true;
      if (!introSeen() && this.me() !== null) showIntro();
    }
    if (!this.game.inSpawnPhase()) {
      updateEventCard(this.game, this.me(), this.eventBus, (t) => this.goTo(t));
    }
  }

  private introChecked = false;

  private me(): PlayerView | null {
    const p = this.game?.myPlayer();
    return p && p.isAlive() ? p : null;
  }

  /** Přesune kameru na další oblast, které hrozí odtržení. */
  private showRisk() {
    const risks = this.me()?.endless()?.risks ?? [];
    if (risks.length === 0) return;
    const risk = risks[this.nextRisk % risks.length];
    this.nextRisk = (this.nextRisk + 1) % risks.length;
    this.eventBus?.emit(
      new GoToPositionEvent(this.game.x(risk.tile), this.game.y(risk.tile)),
    );
  }

  private toggleLens() {
    supplyLens.hatch = !supplyLens.hatch;
    this.revision++;
  }

  private startResearch(id: ResearchId) {
    this.eventBus?.emit(new SendResearchIntentEvent(id));
  }

  /** Herní tooltip (místo systémového title): text a kotva na obrazovce. */
  @state() private tooltip: {
    lines: string[];
    right: number;
    top: number;
  } | null = null;

  /** Posluchače, které nad prvkem ukážou tooltip s textem `text`. */
  private tipOn(text: string) {
    return (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      // HUD je zvětšený přes CSS zoom: pozice fixed se násobí zoomem.
      const zoom =
        parseFloat(getComputedStyle(this).getPropertyValue("--hud-zoom")) || 1;
      this.tooltip = {
        lines: text.split("\n").filter((l) => l !== ""),
        right: Math.max(4, window.innerWidth - r.right) / zoom,
        top: (r.bottom + 6) / zoom,
      };
    };
  }

  private tipOff = () => {
    this.tooltip = null;
  };

  private renderTooltip() {
    const t = this.tooltip;
    if (t === null || t.lines.length === 0) return nothing;
    const [head, ...rest] = t.lines;
    return html`<div
      class="pointer-events-none fixed z-[3000] max-w-[260px] rounded-lg border border-amber-300/40 bg-slate-950/95 px-3 py-2 text-xs leading-snug text-white shadow-xl"
      style="right:${t.right}px;top:${t.top}px"
      role="tooltip"
    >
      <div class="font-bold text-amber-300">${head}</div>
      ${rest.map((l) => html`<div class="mt-1 text-white/85">${l}</div>`)}
    </div>`;
  }

  render() {
    if (!this.visible || this.game.inSpawnPhase()) return nothing;
    const me = this.me();
    const view = me?.endless();
    if (!me || !view) return nothing;

    return html`
      <div
        class="hud-panel rounded-l-lg p-2 text-white text-sm w-[250px] max-w-[90vw] select-none"
        @contextmenu=${(e: Event) => e.preventDefault()}
        @click=${this.tipOff}
        data-revision=${this.revision}
      >
        ${this.renderEconomy(me)}
        ${renderGoalRow(this.game, me, (t) => this.tipOn(t), this.tipOff)}
        ${this.renderMeters(me, view)} ${this.renderActions(me, view)}
        ${this.renderTools(me, view)}
        ${this.garrisonOpen ? this.renderGarrisons(me, view) : nothing}
      </div>
      ${this.treeOpen ? this.renderTree(me) : nothing} ${this.renderTooltip()}
    `;
  }

  // ---------------------------------------------------------------------------
  // Hospodářství: éra, HDP, pořadí, válka/mír
  // ---------------------------------------------------------------------------

  private eraName(era: number): string {
    const { key, goldenAge } = eraKey(era);
    return translateText(`endless.era.${key}`, { n: goldenAge });
  }

  /** Pořadí mezi ekonomikami světa (státy bez kmenů) podle HDP. */
  private rank(me: PlayerView): { rank: number; total: number } {
    const states = this.game
      .players()
      .filter((p) => p.isAlive() && p.type() !== PlayerType.Bot);
    const mine = me.gdp();
    const rank = 1 + states.filter((p) => p !== me && p.gdp() > mine).length;
    return { rank, total: states.length };
  }

  private renderEconomy(me: PlayerView) {
    const era = me.era();
    const gdp = me.gdp();
    const from = eraThreshold(era);
    const to = eraThreshold(era + 1);
    const progress = Math.min(1, Math.max(0, (gdp - from) / (to - from)));
    const { rank, total } = this.rank(me);
    const w = ENDLESS.war;
    const weariness = Math.round(me.warWeariness());
    const penalty = Math.round(w.goldPenaltyAtMax * weariness);
    const bonus = Math.round(w.peaceGoldBonus * me.peace() * 100);
    const tip = [
      translateText("endless.panel.hint_economy"),
      translateText("endless.panel.next_era", {
        name: this.eraName(era + 1),
        gold: renderNumber(Math.round(to)),
      }),
      weariness > 0
        ? translateText("endless.panel.weariness", {
            value: weariness,
            penalty,
          })
        : translateText("endless.panel.peace", { bonus }),
      translateText("endless.panel.hint_war"),
    ].join("\n");
    const atWar = weariness > 0;
    return html`
      <div
        class="rounded bg-black/30 px-1.5 py-1"
        @mouseenter=${this.tipOn(tip)}
        @mouseleave=${this.tipOff}
      >
        <div class="flex items-center justify-between gap-2">
          <span
            class="flex items-center gap-1 font-bold text-amber-300 truncate"
          >
            ${icon("crown", 15)} ${this.eraName(era)}
          </span>
          <span
            class="flex items-center gap-1 text-xs font-bold whitespace-nowrap"
          >
            ${icon("trophy", 13)} ${rank}/${total}
          </span>
        </div>
        <div class="mt-0.5 flex items-center gap-1.5 text-xs">
          <span
            class="flex items-center gap-1 whitespace-nowrap text-green-300"
          >
            ${icon("growth", 13)}
            <b class="text-white">${renderNumber(Math.round(gdp))}</b>/min
          </span>
          <div class="h-1.5 flex-1 rounded bg-black/40">
            <div
              class="h-1.5 rounded bg-amber-400"
              style="width: ${Math.round(progress * 100)}%"
            ></div>
          </div>
          <span
            class="flex items-center gap-0.5 ${
              atWar
                ? weariness >= 50
                  ? "text-red-400"
                  : "text-amber-300"
                : "text-green-300"
            }"
          >
            ${atWar ? icon("war", 13) : icon("peace", 13)}
            ${atWar ? `−${penalty}%` : `+${bonus}%`}
          </span>
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Ukazatele: zásobování → nepokoje ← správa
  // ---------------------------------------------------------------------------

  private renderMeters(me: PlayerView, view: EndlessPlayerView) {
    const u = ENDLESS.unrest;
    const rates = unrestRates(me, view.supplied, view.overextension);
    const perMin = (v: number) => v * UNREST_EVALS_PER_MINUTE;
    const fromSupply = perMin(rates.unsupplied);
    const fromAdmin = perMin(rates.overextension);
    const total = perMin(rates.total);

    const supplied = Math.max(0, Math.min(1, view.supplied));
    const cap = adminCapacity(me, this.game.numLandTiles());
    const tiles = me.numTilesOwned();
    const load = cap > 0 ? tiles / cap : 0;
    const unrest = Math.max(0, Math.min(100, view.unrest));
    const rising = total >= 0.05;
    const risks = view.risks.length;

    const supplyColor = supplied < 0.6 ? BAD : supplied < 0.85 ? WARN : GOOD;
    const adminColor = load > 1.5 ? BAD : load > 1 ? WARN : GOOD;
    const unrestColor = unrest >= 80 ? BAD : unrest >= 50 ? WARN : GOOD;

    const supplyTip = [
      `${translateText("endless.panel.supplied")}: ${Math.round(supplied * 100)} %`,
      translateText("endless.panel.adds_unrest", { value: signed(fromSupply) }),
      translateText("endless.panel.hint_supply"),
      translateText(
        supplyLens.hatch
          ? "endless.panel.lens_hide"
          : "endless.panel.lens_show",
      ),
    ].join("\n");
    const adminTip = [
      `${translateText("endless.panel.administration")}: ${translateText(
        "endless.panel.admin_load",
        { tiles: renderNumber(tiles), cap: renderNumber(Math.round(cap)) },
      )}`,
      translateText("endless.panel.adds_unrest", { value: signed(fromAdmin) }),
      translateText("endless.panel.hint_overextension"),
    ].join("\n");
    const eta =
      rising && unrest < u.secessionAt
        ? roundedSeconds(((u.secessionAt - unrest) / total) * 60)
        : null;
    const parts = [
      `${translateText("endless.panel.from_supply")} ${signed(fromSupply)}`,
      `${translateText("endless.panel.from_admin")} ${signed(fromAdmin)}`,
      rates.war > 0
        ? `${translateText("endless.panel.from_war")} ${signed(perMin(rates.war))}`
        : "",
      `${translateText("endless.panel.from_calm")} ${signed(-perMin(rates.calm))}`,
      rates.garrison > 0
        ? `${translateText("endless.panel.from_garrison")} ${signed(-perMin(rates.garrison))}`
        : "",
    ]
      .filter((p) => p !== "")
      .join(", ");
    const unrestTip = [
      `${translateText("endless.panel.unrest")}: ${Math.round(unrest)} % (${translateText(
        "endless.panel.per_min",
        { value: signed(total) },
      )})`,
      parts,
      eta !== null
        ? translateText("endless.panel.secession_in", {
            time: renderDuration(eta),
          })
        : "",
      risks > 0
        ? translateText("endless.panel.risk_regions", { n: risks })
        : "",
      translateText("endless.panel.hint_unrest"),
    ]
      .filter((l) => l !== "")
      .join("\n");

    return html`
      <div class="mt-1.5 flex items-center justify-between">
        ${this.gauge(
          "supply",
          `${Math.round(supplied * 100)}%`,
          supplied,
          supplyColor,
          supplyTip,
          () => this.toggleLens(),
          46,
          supplyLens.hatch,
        )}
        ${this.arrow(fromSupply, false)}
        <div class="flex flex-col items-center">
          ${this.gauge(
            "unrest",
            `${Math.round(unrest)}%${rising ? "↑" : total <= -0.05 ? "↓" : ""}`,
            unrest / 100,
            unrestColor,
            unrestTip,
            () => this.showRisk(),
            60,
            false,
            u.riskShowAt / 100,
            unrest >= 80 || risks > 0,
          )}
          ${
            eta !== null && (risks > 0 || unrest >= u.riskShowAt)
              ? html`<span
                  class="mt-0.5 flex items-center gap-0.5 text-[10px] font-bold text-red-300"
                  >${icon("hourglass", 11)} ${renderDuration(eta)}</span
                >`
              : nothing
          }
        </div>
        ${this.arrow(fromAdmin, true)}
        ${this.gauge(
          "admin",
          `${Math.round(load * 100)}%`,
          Math.min(1, load),
          adminColor,
          adminTip,
          () => (this.treeOpen = true),
          46,
        )}
      </div>
    `;
  }

  /** Kulatý ukazatel: prstenec 0–1, ikona a krátké číslo uvnitř. */
  private gauge(
    name: EndlessIconName,
    value: string,
    fill: number,
    color: string,
    tip: string,
    onClick: () => void,
    size: number,
    active = false,
    marker?: number,
    pulse = false,
  ) {
    const r = 15.5;
    const c = 2 * Math.PI * r;
    const f = Math.max(0, Math.min(1, fill));
    return html`
      <button
        class="relative shrink-0 rounded-full transition hover:scale-105 ${
          active ? "ring-2 ring-sky-400/70" : ""
        } ${pulse ? "animate-pulse" : ""}"
        style="width:${size}px;height:${size}px"
        @mouseenter=${this.tipOn(tip)}
        @mouseleave=${this.tipOff}
        @click=${onClick}
      >
        <svg
          viewBox="0 0 36 36"
          class="absolute inset-0 h-full w-full -rotate-90"
        >
          <circle
            cx="18"
            cy="18"
            r=${r}
            fill="rgba(0,0,0,0.45)"
            stroke="rgba(255,255,255,0.15)"
            stroke-width="3"
          ></circle>
          <circle
            cx="18"
            cy="18"
            r=${r}
            fill="none"
            stroke=${color}
            stroke-width="3"
            stroke-linecap="round"
            stroke-dasharray="${f * c} ${c}"
          ></circle>
          ${
            marker !== undefined
              ? svg`<line
                  x1="34.5"
                  y1="18"
                  x2="31"
                  y2="18"
                  stroke="white"
                  stroke-width="1.2"
                  transform="rotate(${marker * 360} 18 18)"
                ></line>`
              : nothing
          }
        </svg>
        <span
          class="absolute inset-0 flex flex-col items-center justify-center leading-none"
          style="color:${color}"
        >
          ${icon(name, Math.round(size * 0.38))}
          <span class="mt-0.5 text-[10px] font-bold text-white">${value}</span>
        </span>
      </button>
    `;
  }

  /**
   * Šipka od příčiny k nepokojům. Bez vlivu je tenká a šedá, čím víc
   * příčina přidává, tím je tlustší a červenější; nad ní je +x/min.
   */
  private arrow(perMin: number, leftward: boolean) {
    const bad = perMin >= 0.05;
    const strength = Math.min(1, Math.max(0, perMin / 8));
    const color = !bad ? "rgba(255,255,255,0.25)" : strength > 0.5 ? BAD : WARN;
    const h = bad ? 2 + Math.round(strength * 4) : 1;
    return html`
      <div class="flex flex-1 flex-col items-center px-0.5">
        <span class="h-3 text-[9px] font-bold" style="color:${color}">
          ${bad ? signed(perMin) : ""}
        </span>
        <div
          class="flex w-full items-center ${leftward ? "flex-row-reverse" : ""}"
        >
          <div
            class="flex-1 rounded"
            style="height:${h}px;background:${color}"
          ></div>
          <div
            style="width:0;height:0;border-top:${h + 3}px solid transparent;border-bottom:${
              h + 3
            }px solid transparent;${
              leftward ? "border-right" : "border-left"
            }:${h + 4}px solid ${color}"
          ></div>
        </div>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Akce: uklidnit, ohrožené oblasti, výzkum
  // ---------------------------------------------------------------------------

  private renderActions(me: PlayerView, view: EndlessPlayerView) {
    const u = ENDLESS.unrest;
    const calmCost = calmUnrestCost(me.gdp());
    const canCalm = view.unrest > 0 && me.gold() >= calmCost;
    const risks = view.risks.length;
    const garrisons = (view.garrisons ?? []).length;
    const active = view.active;
    const done = active ? this.progress(active.startTick, active.endTick) : 0;
    return html`
      <div class="mt-1.5 flex items-center gap-1">
        <button
          class="flex items-center gap-1 ${iconButton(canCalm)}"
          ?disabled=${!canCalm}
          @mouseenter=${this.tipOn(
            translateText("endless.panel.hint_calm", {
              value: u.calmAction.amount,
            }),
          )}
          @mouseleave=${this.tipOff}
          @click=${() => this.eventBus?.emit(new SendCalmUnrestIntentEvent())}
        >
          <span class="text-pink-300">${icon("calm", 14)}</span>
          <span class="text-[10px]">−${u.calmAction.amount}%</span>
          ${gold(11)}<span class="text-[10px]">${renderNumber(calmCost)}</span>
        </button>
        ${
          risks > 0
            ? html`<button
                class="relative rounded bg-red-700/80 px-2 py-0.5 hover:bg-red-600 animate-pulse"
                @mouseenter=${this.tipOn(translateText("endless.panel.risk_regions", { n: risks }))}
                @mouseleave=${this.tipOff}
                @click=${() => this.showRisk()}
              >
                ${icon("pin", 14)}
                <span
                  class="absolute -right-1 -top-1 rounded-full bg-red-500 px-1 text-[9px] font-bold"
                  >${risks}</span
                >
              </button>`
            : nothing
        }
        ${
          risks > 0 || garrisons > 0
            ? html`<button
                class="relative rounded border px-2 py-0.5 transition ${
                  this.garrisonOpen
                    ? "border-amber-300 bg-amber-400/20 text-amber-200"
                    : "border-gray-400 text-amber-200 hover:bg-white/10"
                }"
                data-garrison-toggle
                @mouseenter=${this.tipOn(translateText("endless.garrison.hint_open"))}
                @mouseleave=${this.tipOff}
                @click=${() => (this.garrisonOpen = !this.garrisonOpen)}
              >
                ${icon("garrison", 14)}
                ${
                  garrisons > 0
                    ? html`<span
                        class="absolute -right-1 -top-1 rounded-full bg-amber-500 px-1 text-[9px] font-bold text-black"
                        >${garrisons}</span
                      >`
                    : nothing
                }
              </button>`
            : nothing
        }
        <button
          class="relative ml-auto flex items-center gap-1 rounded border border-gray-400 px-2 py-0.5 hover:bg-white/10"
          @mouseenter=${this.tipOn(translateText("endless.panel.open"))}
          @mouseleave=${this.tipOff}
          @click=${() => (this.treeOpen = !this.treeOpen)}
        >
          <span class="text-sky-300">${icon("research", 14)}</span>
          ${
            active
              ? html`${icon(RESEARCH_ICON[active.id], 13)}
                  <span class="h-1.5 w-8 rounded bg-black/40">
                    <span
                      class="block h-1.5 rounded bg-sky-400"
                      style="width:${Math.round(done * 100)}%"
                    ></span>
                  </span>`
              : html`<span class="text-[10px]"
                  >${translateText("endless.panel.research")}</span
                >`
          }
        </button>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Nástroje tažením: opevnit hranici, zásobovací cesta
  // ---------------------------------------------------------------------------

  private renderTools(me: PlayerView, view: EndlessPlayerView) {
    const roadsLeft = ENDLESS.roads.maxRoads - (view.roads ?? []).length;
    const tool = (
      id: DragTool,
      iconName: EndlessIconName,
      color: string,
      enabled: boolean,
    ) => {
      const on = this.activeTool === id;
      return html`<button
        class="flex flex-1 items-center justify-center gap-1 rounded border px-1.5 py-0.5 text-[10px] transition ${
          on
            ? "border-amber-300 bg-amber-400/25 text-amber-100"
            : enabled
              ? "border-gray-400 hover:bg-white/10"
              : "border-gray-700 text-gray-500 cursor-not-allowed"
        }"
        ?disabled=${!enabled}
        data-tool=${id}
        @mouseenter=${this.tipOn(translateText(`endless.tool.${id}_hint`))}
        @mouseleave=${this.tipOff}
        @click=${() => this.toggleTool(id)}
      >
        <span class=${color}>${icon(iconName, 13)}</span>
        ${translateText(`endless.tool.${id}`)}
      </button>`;
    };
    return html`<div class="mt-1 flex items-center gap-1">
      ${tool("fortify", "fortification", "text-amber-300", true)}
      ${tool("road", "logistics", "text-orange-300", roadsLeft > 0)}
      <button
        class="rounded border border-gray-400 px-1.5 py-0.5 hover:bg-white/10"
        data-intro-open
        @mouseenter=${this.tipOn(translateText("endless.intro.title"))}
        @mouseleave=${this.tipOff}
        @click=${() => showIntro()}
      >
        ${icon("help", 13)}
      </button>
    </div>`;
  }

  /** Zapne nebo vypne nástroj tažením. */
  private toggleTool(tool: DragTool) {
    this.dragTool?.close();
    this.dragTool = null;
    if (this.activeTool === tool) {
      this.activeTool = null;
      return;
    }
    this.activeTool = tool;
    this.dragTool = new DragLineTool({
      color: tool === "fortify" ? "#fbbf24" : "#fb923c",
      label: (x1, y1, x2, y2) => this.toolLabel(tool, x1, y1, x2, y2),
      onDone: (x1, y1, x2, y2) => {
        this.activeTool = null;
        this.dragTool = null;
        const a = this.tileAt(x1, y1);
        const b = this.tileAt(x2, y2);
        if (a === null || b === null) return;
        this.eventBus?.emit(new SendDragToolIntentEvent(tool, a, b));
      },
      onCancel: () => {
        this.activeTool = null;
        this.dragTool = null;
      },
    });
    this.dragTool.open();
  }

  private tileAt(x: number, y: number): number | null {
    if (!this.transformHandler) return null;
    const c = this.transformHandler.screenToWorldCoordinates(x, y);
    if (!this.game.isValidCoord(c.x, c.y)) return null;
    return this.game.ref(c.x, c.y);
  }

  /** Popisek u kurzoru: délka tahu, cena nebo počet postů, varování. */
  private toolLabel(
    tool: DragTool,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
  ): string {
    const a = this.tileAt(x1, y1);
    const b = this.tileAt(x2, y2);
    if (a === null || b === null) return "";
    const len = Math.sqrt(this.game.euclideanDistSquared(a, b));
    const me = this.me();
    if (tool === "fortify") {
      const posts = Math.min(
        ENDLESS.fortify.maxPosts,
        Math.round(len / ENDLESS.fortify.spacingTiles) + 1,
      );
      return translateText("endless.tool.fortify_label", { n: posts });
    }
    const tiles = Math.round(Math.min(ENDLESS.roads.maxLength, len));
    if (me === null || this.game.owner(a) !== me) {
      return translateText("endless.tool.road_start_home");
    }
    return translateText("endless.tool.road_label", {
      tiles,
      gold: renderNumber(roadCost(tiles)),
    });
  }

  // ---------------------------------------------------------------------------
  // Posádky: vojáci odvelení do ohrožených oblastí
  // ---------------------------------------------------------------------------

  /** Posádky a ohrožené oblasti bez posádky, v pořadí na mapě. */
  private garrisonRows(view: EndlessPlayerView) {
    const near = (a: number, b: number, r: number) =>
      this.game.euclideanDistSquared(a, b) <= r * r;
    const rows = (view.garrisons ?? []).map((g) => ({
      ...g,
      risk: view.risks.some((r) => near(g.tile, r.tile, g.radius)),
    }));
    for (const r of view.risks) {
      if (rows.some((g) => near(g.tile, r.tile, g.radius))) continue;
      rows.push({ tile: r.tile, radius: r.radius, troops: 0, risk: true });
    }
    return rows;
  }

  private sendGarrison(tile: number, troops: number) {
    this.eventBus?.emit(new SendGarrisonIntentEvent(tile, troops));
  }

  private goTo(tile: number) {
    this.eventBus?.emit(
      new GoToPositionEvent(this.game.x(tile), this.game.y(tile)),
    );
  }

  private renderGarrisons(me: PlayerView, view: EndlessPlayerView) {
    const rows = this.garrisonRows(view);
    const upkeep = garrisonUpkeepPerMinute(me);
    const held = garrisonTroops(me);
    const free = me.troops();
    return html`
      <div
        class="mt-1.5 rounded-md border border-amber-300/30 bg-black/30 p-1.5"
        data-garrison-panel
      >
        <div
          class="mb-1 flex items-center gap-1 text-xs font-bold text-amber-200"
        >
          ${icon("garrison", 13)} ${translateText("endless.garrison.title")}
          <button
            class="ml-auto rounded p-0.5 text-gray-300 hover:bg-white/10"
            @click=${() => (this.garrisonOpen = false)}
          >
            ${icon("close", 11)}
          </button>
        </div>
        ${
          rows.length === 0
            ? html`<div class="text-[11px] text-white/70">
                ${translateText("endless.garrison.none")}
              </div>`
            : rows.map((g, i) => this.renderGarrisonRow(g, i, free))
        }
        <div
          class="mt-1 flex items-center gap-2 border-t border-white/10 pt-1 text-[10px] text-white/80"
          @mouseenter=${this.tipOn(translateText("endless.garrison.hint_cost"))}
          @mouseleave=${this.tipOff}
        >
          <span class="flex items-center gap-0.5"
            >${icon("troops", 11)} ${renderTroops(held)}</span
          >
          <span class="flex items-center gap-0.5 text-amber-200"
            >${gold(10)} −${renderNumber(Math.round(upkeep))}/min</span
          >
        </div>
      </div>
    `;
  }

  private renderGarrisonRow(
    g: { tile: number; radius: number; troops: number; risk: boolean },
    i: number,
    free: number,
  ) {
    const need = garrisonRequired(g.radius);
    const s = garrisonStrength(g);
    const full = s >= 1;
    const step = Math.max(1, Math.round(need / 4));
    const color = full ? GOOD : g.risk ? BAD : WARN;
    const state = full
      ? translateText("endless.garrison.held")
      : g.risk
        ? translateText("endless.garrison.threat")
        : translateText("endless.garrison.partial");
    const tip = [
      `${translateText("endless.garrison.region", { n: i + 1 })}: ${state}`,
      translateText("endless.garrison.need", {
        need: renderTroops(need),
        have: renderTroops(g.troops),
      }),
      translateText("endless.garrison.hint_row"),
    ].join("\n");
    const canAdd = free > 1 && !full;
    const btn = (enabled: boolean) =>
      `rounded border p-0.5 transition ${
        enabled
          ? "border-gray-400 hover:bg-white/10"
          : "border-gray-700 text-gray-500 cursor-not-allowed"
      }`;
    return html`
      <div class="mt-0.5 flex items-center gap-1" data-garrison-row>
        <button
          class="rounded p-0.5 hover:bg-white/10 ${g.risk && !full ? "text-red-300 animate-pulse" : "text-gray-200"}"
          @mouseenter=${this.tipOn(tip)}
          @mouseleave=${this.tipOff}
          @click=${() => this.goTo(g.tile)}
        >
          ${icon("pin", 13)}
        </button>
        <div
          class="relative h-3.5 flex-1 overflow-hidden rounded bg-black/50"
          @mouseenter=${this.tipOn(tip)}
          @mouseleave=${this.tipOff}
        >
          <div
            class="h-full rounded"
            style="width:${Math.round(s * 100)}%;background:${color}"
          ></div>
          <span
            class="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white"
            style="text-shadow:0 0 2px #000"
            >${renderTroops(g.troops)} / ${renderTroops(need)}</span
          >
        </div>
        <button
          class=${btn(g.troops > 0)}
          ?disabled=${g.troops <= 0}
          @click=${() => this.sendGarrison(g.tile, Math.max(0, g.troops - step))}
        >
          ${icon("minus", 11)}
        </button>
        <button
          class=${btn(canAdd)}
          ?disabled=${!canAdd}
          @click=${() => this.sendGarrison(g.tile, Math.min(need, g.troops + step))}
        >
          ${icon("plus", 11)}
        </button>
        <button
          class="${btn(canAdd)} text-emerald-300"
          ?disabled=${!canAdd}
          @mouseenter=${this.tipOn(translateText("endless.garrison.hint_full"))}
          @mouseleave=${this.tipOff}
          @click=${() => this.sendGarrison(g.tile, need)}
        >
          ${icon("check", 11)}
        </button>
        <button
          class="${btn(g.troops > 0)} text-red-300"
          ?disabled=${g.troops <= 0}
          @mouseenter=${this.tipOn(translateText("endless.garrison.hint_release"))}
          @mouseleave=${this.tipOff}
          @click=${() => this.sendGarrison(g.tile, 0)}
        >
          ${icon("close", 11)}
        </button>
      </div>
    `;
  }

  private progress(start: number, end: number): number {
    const now = this.game.ticks();
    return Math.min(1, Math.max(0, (now - start) / Math.max(1, end - start)));
  }

  // ---------------------------------------------------------------------------
  // Strom výzkumu
  // ---------------------------------------------------------------------------

  private renderTree(me: PlayerView) {
    return html`
      <div
        class="fixed left-0 top-0 z-[2000] flex items-center justify-center bg-black/50"
        style="width: calc(100vw / var(--hud-zoom, 1)); height: calc(100vh / var(--hud-zoom, 1));"
        @click=${() => (this.treeOpen = false)}
        @contextmenu=${(e: Event) => e.preventDefault()}
      >
        <div
          class="hud-panel rounded-xl p-4 text-white max-w-[95vw]"
          @click=${(e: Event) => e.stopPropagation()}
        >
          <div class="mb-3 flex items-center justify-between gap-4">
            <span class="flex items-center gap-2 text-lg font-bold">
              <span class="text-sky-300">${icon("research", 20)}</span>
              ${translateText("endless.panel.research")}
            </span>
            <span class="flex items-center gap-1 text-sm">
              ${gold(14)} ${renderNumber(me.gold())}
            </span>
            <button
              class="rounded p-1 hover:bg-white/10"
              @click=${() => (this.treeOpen = false)}
            >
              ${icon("close", 16)}
            </button>
          </div>
          <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
            ${RESEARCH_BRANCHES.map((b) => this.renderBranch(me, b))}
          </div>
        </div>
      </div>
    `;
  }

  private renderBranch(me: PlayerView, branch: ResearchBranch) {
    const items = RESEARCH_IDS.filter(
      (id) => researchItem(id).branch === branch,
    );
    return html`
      <div class="flex flex-col items-center gap-2 rounded-lg bg-black/30 p-3">
        <div
          class="flex items-center gap-1 text-xs font-bold uppercase tracking-wide opacity-80"
        >
          ${icon(BRANCH_ICON[branch], 14)}
          ${translateText(`endless.branch.${branch}`)}
        </div>
        ${items.map(
          (id, i) => html`
            ${i > 0 ? html`<div class="h-3 w-0.5 bg-white/20"></div>` : nothing}
            ${this.renderNode(me, id)}
          `,
        )}
      </div>
    `;
  }

  /** Uzel stromu: velká ikona, úroveň, kroužek postupu a cena. */
  private renderNode(me: PlayerView, id: ResearchId) {
    const level = me.researchLevel(id);
    const cost = this.game.config().researchCostFor(me, id);
    const seconds = researchTicks(id, level) / TICKS_PER_SECOND;
    const active = me.endless()?.active ?? null;
    const running = active?.id === id;
    const busy = active !== null;
    const affordable = me.gold() >= cost;
    const disabled = busy || !affordable;
    const bonus = Math.round(researchBonus(me, id) * 100);
    const sign = bonus === 0 ? "" : REDUCING.has(id) ? "−" : "+";
    const done =
      running && active ? this.progress(active.startTick, active.endTick) : 0;
    const left =
      running && active
        ? Math.max(0, (active.endTick - this.game.ticks()) / TICKS_PER_SECOND)
        : 0;
    const tip = [
      `${translateText(`endless.research.${id}.name`)} · ${translateText(
        "endless.panel.level",
        { level },
      )}`,
      translateText(`endless.research.${id}.desc`),
      translateText("endless.panel.bonus", { bonus: `${sign}${bonus} %` }),
      busy && !running ? translateText("endless.panel.busy") : "",
      !affordable && !busy ? translateText("endless.panel.no_gold") : "",
    ]
      .filter((l) => l !== "")
      .join("\n");
    const r = 16;
    const c = 2 * Math.PI * r;
    return html`
      <button
        class="group flex flex-col items-center ${
          disabled && !running ? "opacity-50 cursor-not-allowed" : ""
        }"
        @mouseenter=${this.tipOn(tip)}
        @mouseleave=${this.tipOff}
        ?disabled=${disabled}
        @click=${() => this.startResearch(id)}
      >
        <span
          class="relative flex h-16 w-16 items-center justify-center rounded-full border-2 ${
            running
              ? "border-sky-400 text-sky-300"
              : disabled
                ? "border-gray-600 text-gray-300"
                : "border-amber-300 text-amber-200 group-hover:scale-110"
          } bg-black/50 transition"
        >
          ${icon(RESEARCH_ICON[id], 30)}
          ${
            running
              ? html`<svg
                  viewBox="0 0 36 36"
                  class="absolute -inset-1 h-[72px] w-[72px] -rotate-90"
                >
                  <circle
                    cx="18"
                    cy="18"
                    r=${r}
                    fill="none"
                    stroke="#38bdf8"
                    stroke-width="2.5"
                    stroke-dasharray="${done * c} ${c}"
                  ></circle>
                </svg>`
              : nothing
          }
          <span
            class="absolute -bottom-1 -right-1 rounded-full bg-amber-500 px-1.5 text-xs font-bold text-black"
            >${level}</span
          >
        </span>
        <span class="mt-1 text-xs font-bold">
          ${translateText(`endless.research.${id}.name`)}
        </span>
        <span class="flex items-center gap-1 text-[10px] opacity-80">
          ${
            running
              ? html`${icon("hourglass", 10)} ${renderDuration(left)}`
              : html`${gold(10)} ${renderNumber(cost)} ${icon("clock", 10)}
                ${renderDuration(seconds)}`
          }
        </span>
      </button>
    `;
  }
}

/** Číslo se znaménkem a jedním desetinným místem (+1.2, −0.4). */
function signed(v: number): string {
  const r = Math.round(v * 10) / 10;
  if (r === 0) return "0";
  return `${r > 0 ? "+" : "−"}${Math.abs(r).toFixed(1)}`;
}

function iconButton(enabled: boolean): string {
  return `rounded border px-2 py-0.5 whitespace-nowrap transition ${
    enabled
      ? "border-gray-400 hover:border-gray-100 hover:bg-white/10"
      : "border-gray-600 text-gray-400 cursor-not-allowed"
  }`;
}

/** Odhad času: pod minutu na sekundy, jinak na celé minuty. */
function roundedSeconds(seconds: number): number {
  return seconds < 60 ? Math.round(seconds) : Math.round(seconds / 60) * 60;
}
