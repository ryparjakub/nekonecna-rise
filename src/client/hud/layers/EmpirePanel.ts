// Panel nekonečného režimu: hospodářství (HDP, éra, pořadí, válka a mír),
// stav státu (nepokoje, zásobování, správa) a výzkum ve čtyřech větvích.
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
  researchBonus,
  researchItem,
  researchTicks,
  UNREST_EVALS_PER_MINUTE,
  unrestRates,
} from "@openfront/engine-lib/configuration/EndlessRules";
import { renderNumber } from "@openfront/engine-lib/Format";
import { EventBus } from "@openfront/shared/EventBus";
import { html, LitElement, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import { Controller } from "../../Controller";
import { GoToPositionEvent } from "../../TransformHandler";
import {
  SendCalmUnrestIntentEvent,
  SendResearchIntentEvent,
} from "../../Transport";
import { renderDuration, translateText } from "../../Utils";
import { GameView, PlayerView } from "../../view";

const TICKS_PER_SECOND = 10;

/** Výzkumy, jejichž bonus snižuje cenu (ukazují se se znaménkem minus). */
const REDUCING: ReadonlySet<ResearchId> = new Set(["engineering"]);

@customElement("empire-panel")
export class EmpirePanel extends LitElement implements Controller {
  public game: GameView;
  public eventBus: EventBus;

  @state() private visible = false;
  @state() private expanded = false;
  /** Zvyšuje se při každém ticku, aby se panel překreslil. */
  @state() private revision = 0;
  /** Která ohrožená oblast se ukáže příštím kliknutím na „Ukázat“. */
  private nextRisk = 0;

  createRenderRoot() {
    return this; // Tailwind
  }

  init() {
    this.visible = this.game?.config()?.gameConfig()?.endless === true;
  }

  getTickIntervalMs() {
    return 500;
  }

  tick() {
    if (!this.visible) return;
    this.revision++;
  }

  private me(): PlayerView | null {
    const p = this.game?.myPlayer();
    return p && p.isAlive() ? p : null;
  }

  private toggle() {
    this.expanded = !this.expanded;
  }

  /** Přesune kameru na další oblast, které hrozí odtržení. */
  private showRisk() {
    const risks = this.me()?.endless()?.risks ?? [];
    if (risks.length === 0) return;
    const risk = risks[this.nextRisk % risks.length];
    this.nextRisk = (this.nextRisk + 1) % risks.length;
    const x = this.game.x(risk.tile);
    const y = this.game.y(risk.tile);
    this.eventBus?.emit(new GoToPositionEvent(x, y));
  }

  private startResearch(id: ResearchId) {
    this.eventBus?.emit(new SendResearchIntentEvent(id));
  }

  render() {
    if (!this.visible || this.game.inSpawnPhase()) return nothing;
    const me = this.me();
    const view = me?.endless();
    if (!me || !view) return nothing;

    return html`
      <div
        class="hud-panel rounded-l-lg p-2 text-white text-sm w-[300px] max-w-[90vw]"
        @contextmenu=${(e: Event) => e.preventDefault()}
        data-revision=${this.revision}
      >
        <button
          class="flex w-full items-center justify-between gap-2 font-bold"
          title=${translateText("endless.panel.open")}
          @click=${this.toggle}
        >
          <span>${translateText("endless.panel.title")}</span>
          <span class="text-xs opacity-70">${this.expanded ? "▲" : "▼"}</span>
        </button>
        ${this.renderEconomy(me)} ${this.renderState(me, view)}
        ${this.renderActive(me)}
        ${this.expanded ? this.renderResearch(me) : nothing}
      </div>
    `;
  }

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
    return html`
      <div
        class="mt-1 rounded bg-black/30 p-1.5 text-xs"
        title=${translateText("endless.panel.hint_economy")}
      >
        <div class="flex items-baseline justify-between gap-2">
          <span class="font-bold text-amber-300 text-sm truncate">
            ${this.eraName(era)}
          </span>
          <span class="opacity-80 whitespace-nowrap">
            ${translateText("endless.panel.rank", { rank, total })}
          </span>
        </div>
        <div class="flex items-baseline justify-between gap-2">
          <span>
            ${translateText("endless.panel.gdp")}
            <b
              >${translateText("endless.panel.per_minute", {
                gold: renderNumber(Math.round(gdp)),
              })}</b
            >
          </span>
          <span class="opacity-70 truncate">
            ${translateText("endless.panel.next_era", {
              name: this.eraName(era + 1),
              gold: renderNumber(Math.round(to)),
            })}
          </span>
        </div>
        <div class="mt-1 h-1.5 rounded bg-black/40">
          <div
            class="h-1.5 rounded bg-amber-400"
            style="width: ${Math.round(progress * 100)}%"
          ></div>
        </div>
        <div class="mt-1" title=${translateText("endless.panel.hint_war")}>
          ${
            weariness > 0
              ? html`<span
                  class=${weariness >= 50 ? "text-red-400" : "text-amber-300"}
                >
                  ${translateText("endless.panel.weariness", {
                    value: weariness,
                    penalty,
                  })}
                </span>`
              : html`<span class="text-green-300">
                  ${translateText("endless.panel.peace", { bonus })}
                </span>`
          }
        </div>
      </div>
    `;
  }

  /**
   * Stav státu jako tři provázané pruhy: zásobování a správa (příčiny) a pod
   * nimi nepokoje (důsledek). U příčin je vidět, kolik %/min nepokojů
   * přidávají, u nepokojů celý rozpad a čas do odtržení. Každý pruh má akci,
   * kterou ho hráč ovlivní.
   */
  private renderState(me: PlayerView, view: EndlessPlayerView) {
    const u = ENDLESS.unrest;
    const rates = unrestRates(me, view.supplied, view.overextension);
    const perMin = (v: number) => v * UNREST_EVALS_PER_MINUTE;
    const supplied = Math.round(view.supplied * 100);
    const cap = adminCapacity(me, this.game.numLandTiles());
    const tiles = me.numTilesOwned();
    const load = cap > 0 ? tiles / cap : 0;
    const unrest = Math.max(0, Math.min(100, view.unrest));
    const total = perMin(rates.total);
    const rising = total >= 0.05;
    const eta =
      rising && unrest < u.secessionAt
        ? translateText("endless.panel.secession_in", {
            time: renderDuration(
              roundedSeconds(((u.secessionAt - unrest) / total) * 60),
            ),
          })
        : "";
    const calmCost = calmUnrestCost(me.gdp());
    const canCalm = unrest > 0 && me.gold() >= calmCost;
    const risks = view.risks.length;
    return html`
      <div class="mt-1 rounded bg-black/30 p-1.5 text-xs">
        ${this.bar(
          translateText("endless.panel.supplied"),
          `${supplied} %`,
          view.supplied,
          supplied < 60
            ? "bg-red-500"
            : supplied < 85
              ? "bg-amber-400"
              : "bg-green-500",
          translateText("endless.panel.hint_supply"),
        )}
        <div class="flex items-center justify-between gap-1">
          ${this.cause(perMin(rates.unsupplied))}
          ${this.researchButton(me, "logistics")}
        </div>

        <div class="mt-1.5">
          ${this.bar(
            translateText("endless.panel.administration"),
            translateText("endless.panel.admin_load", {
              tiles: renderNumber(tiles),
              cap: renderNumber(Math.round(cap)),
            }),
            Math.min(1, load),
            load > 1.5
              ? "bg-red-500"
              : load > 1
                ? "bg-amber-400"
                : "bg-green-500",
            translateText("endless.panel.hint_overextension"),
          )}
        </div>
        <div class="flex items-center justify-between gap-1">
          ${this.cause(perMin(rates.overextension))}
          ${this.researchButton(me, "administration")}
        </div>

        <div class="mt-1.5 border-t border-white/10 pt-1.5">
          ${this.bar(
            translateText("endless.panel.unrest"),
            `${Math.round(unrest)} %${rising ? " ↑" : total <= -0.05 ? " ↓" : ""}`,
            unrest / 100,
            unrest >= 80
              ? "bg-red-500 animate-pulse"
              : unrest >= 50
                ? "bg-amber-400"
                : "bg-green-500",
            translateText("endless.panel.hint_unrest"),
            u.riskShowAt / 100,
          )}
        </div>
        <div class="mt-0.5 flex flex-wrap gap-x-2 opacity-90">
          ${this.unrestPart("endless.panel.from_supply", perMin(rates.unsupplied))}
          ${this.unrestPart("endless.panel.from_admin", perMin(rates.overextension))}
          ${rates.war > 0 ? this.unrestPart("endless.panel.from_war", perMin(rates.war)) : nothing}
          ${this.unrestPart("endless.panel.from_calm", -perMin(rates.calm))}
        </div>
        <div class="flex items-center justify-between gap-1">
          <span class=${rising ? "text-red-300" : "text-green-300"}>
            <b
              >${translateText("endless.panel.per_min", { value: signed(total) })}</b
            >
            ${eta ? html` · <b>${eta}</b>` : nothing}
          </span>
        </div>
        ${
          risks > 0
            ? html`<div class="mt-0.5 text-red-300">
                ${translateText("endless.panel.risk_regions", { n: risks })}
              </div>`
            : nothing
        }
        <div class="mt-1 flex gap-1">
          <button
            class=${actionClass(canCalm)}
            ?disabled=${!canCalm}
            title=${translateText("endless.panel.hint_calm", {
              value: u.calmAction.amount,
            })}
            @click=${() => this.eventBus?.emit(new SendCalmUnrestIntentEvent())}
          >
            ${translateText("endless.panel.calm", { value: u.calmAction.amount })}
            · 💰${renderNumber(calmCost)}
          </button>
          ${
            risks > 0
              ? html`<button
                  class="rounded bg-red-700/80 px-1.5 py-0.5 text-white hover:bg-red-600"
                  @click=${() => this.showRisk()}
                >
                  ${translateText("endless.panel.show_risk")}
                </button>`
              : nothing
          }
        </div>
      </div>
    `;
  }

  /** Jeden pruh: popisek, hodnota vpravo, výplň 0–1 a volitelná značka. */
  private bar(
    label: string,
    value: string,
    fill: number,
    color: string,
    hint: string,
    marker?: number,
  ) {
    const pct = Math.round(Math.max(0, Math.min(1, fill)) * 100);
    return html`
      <div title=${hint}>
        <div class="flex justify-between gap-2">
          <span class="opacity-80">${label}</span>
          <span class="font-bold whitespace-nowrap">${value}</span>
        </div>
        <div class="relative mt-0.5 h-2 rounded bg-black/50">
          <div class="h-2 rounded ${color}" style="width: ${pct}%"></div>
          ${
            marker !== undefined
              ? html`<div
                  class="absolute top-0 h-2 w-px bg-white/60"
                  style="left: ${Math.round(marker * 100)}%"
                ></div>`
              : nothing
          }
        </div>
      </div>
    `;
  }

  /** Řádek pod příčinou: kolik %/min nepokojů přidává. */
  private cause(perMin: number) {
    const bad = perMin >= 0.05;
    return html`<span
      class=${bad ? "text-red-300" : "text-green-300 opacity-80"}
    >
      ↳
      ${
        bad
          ? translateText("endless.panel.adds_unrest", {
              value: signed(perMin),
            })
          : translateText("endless.panel.no_unrest")
      }
    </span>`;
  }

  /** Položka rozpadu nepokojů, např. „správa +4,3“. */
  private unrestPart(key: string, perMin: number) {
    const color =
      perMin >= 0.05
        ? "text-red-300"
        : perMin <= -0.05
          ? "text-green-300"
          : "opacity-60";
    return html`<span class=${color}
      >${translateText(key)} ${signed(perMin)}</span
    >`;
  }

  /** Krátké tlačítko výzkumu, který danou příčinu zlepší. */
  private researchButton(me: PlayerView, id: ResearchId) {
    const cost = this.game.config().researchCostFor(me, id);
    const busy = (me.endless()?.active ?? null) !== null;
    const ok = !busy && me.gold() >= cost;
    const reason = busy
      ? translateText("endless.panel.busy")
      : !ok
        ? translateText("endless.panel.no_gold")
        : translateText(`endless.research.${id}.desc`);
    return html`<button
      class=${actionClass(ok)}
      ?disabled=${!ok}
      title=${reason}
      @click=${() => this.startResearch(id)}
    >
      ${translateText(`endless.research.${id}.name`)}
      ${me.researchLevel(id) + 1} · 💰${renderNumber(cost)}
    </button>`;
  }

  private renderActive(me: PlayerView) {
    const active = me.endless()?.active;
    if (!active) return nothing;
    const now = this.game.ticks();
    const total = Math.max(1, active.endTick - active.startTick);
    const done = Math.min(1, Math.max(0, (now - active.startTick) / total));
    const left = Math.max(0, (active.endTick - now) / TICKS_PER_SECOND);
    return html`
      <div class="mt-2 text-xs">
        <div class="flex justify-between gap-2">
          <span class="truncate">
            ${translateText("endless.panel.researching", {
              name: translateText(`endless.research.${active.id}.name`),
              level: me.researchLevel(active.id) + 1,
            })}
          </span>
          <span class="opacity-70 whitespace-nowrap">
            ${translateText("endless.panel.time_left", {
              time: renderDuration(left),
            })}
          </span>
        </div>
        <div class="mt-1 h-1.5 rounded bg-black/40">
          <div
            class="h-1.5 rounded bg-sky-400"
            style="width: ${Math.round(done * 100)}%"
          ></div>
        </div>
      </div>
    `;
  }

  private renderResearch(me: PlayerView) {
    return html`
      <div class="mt-2 max-h-[55vh] overflow-y-auto pr-1">
        ${RESEARCH_BRANCHES.map((branch) => this.renderBranch(me, branch))}
      </div>
    `;
  }

  private renderBranch(me: PlayerView, branch: ResearchBranch) {
    const items = RESEARCH_IDS.filter(
      (id) => researchItem(id).branch === branch,
    );
    return html`
      <div class="mt-2">
        <div class="text-xs font-bold uppercase tracking-wide opacity-80">
          ${translateText(`endless.branch.${branch}`)}
        </div>
        ${items.map((id) => this.renderItem(me, id))}
      </div>
    `;
  }

  private renderItem(me: PlayerView, id: ResearchId) {
    const level = me.researchLevel(id);
    const cost = this.game.config().researchCostFor(me, id);
    const seconds = researchTicks(id, level) / TICKS_PER_SECOND;
    const busy = (me.endless()?.active ?? null) !== null;
    const affordable = me.gold() >= cost;
    const disabled = busy || !affordable;
    const bonus = Math.round(researchBonus(me, id) * 100);
    const sign = bonus === 0 ? "" : REDUCING.has(id) ? "−" : "+";
    const bonusText = `${sign}${bonus} %`;
    const reason = busy
      ? translateText("endless.panel.busy")
      : !affordable
        ? translateText("endless.panel.no_gold")
        : "";
    return html`
      <div
        class="mt-1 rounded bg-black/30 p-1.5"
        title=${translateText(`endless.research.${id}.desc`)}
      >
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold truncate">
            ${translateText(`endless.research.${id}.name`)}
          </span>
          <span class="text-xs opacity-80 whitespace-nowrap">
            ${translateText("endless.panel.level", { level })}
          </span>
        </div>
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="opacity-80">
            ${translateText("endless.panel.bonus", { bonus: bonusText })}
          </span>
          <button
            class="rounded border px-1.5 py-0.5 transition
              ${
              disabled
                ? "border-gray-600 text-gray-400 cursor-not-allowed"
                : "border-gray-400 hover:border-gray-100 hover:bg-white/10"
            }"
            ?disabled=${disabled}
            title=${reason}
            @click=${() => this.startResearch(id)}
          >
            ${translateText("endless.panel.start")} · 💰${renderNumber(cost)} ·
            ${renderDuration(seconds)}
          </button>
        </div>
      </div>
    `;
  }
}

/** Číslo se znaménkem a jedním desetinným místem (+1.2, −0.4). */
function signed(v: number): string {
  const r = Math.round(v * 10) / 10;
  if (r === 0) return "0";
  return `${r > 0 ? "+" : "−"}${Math.abs(r).toFixed(1)}`;
}

function actionClass(enabled: boolean): string {
  return `rounded border px-1.5 py-0.5 whitespace-nowrap transition ${
    enabled
      ? "border-gray-400 hover:border-gray-100 hover:bg-white/10"
      : "border-gray-600 text-gray-400 cursor-not-allowed"
  }`;
}

/** Odhad času: pod minutu na sekundy, jinak na celé minuty. */
function roundedSeconds(seconds: number): number {
  return seconds < 60 ? Math.round(seconds) : Math.round(seconds / 60) * 60;
}
