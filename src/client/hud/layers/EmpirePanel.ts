// Panel nekonečného režimu: hospodářství (HDP, éra, pořadí, válka a mír),
// stav státu (nepokoje, zásobování, správa) a výzkum ve čtyřech větvích.
// Ukazuje se jen ve hře s gameConfig.endless.

import {
  eraKey,
  RESEARCH_BRANCHES,
  RESEARCH_IDS,
  ResearchBranch,
  ResearchId,
} from "@openfront/engine-api/game/Endless";
import { PlayerType } from "@openfront/engine-api/game/GameTypes";
import {
  ENDLESS,
  eraThreshold,
  researchBonus,
  researchItem,
  researchTicks,
} from "@openfront/engine-lib/configuration/EndlessRules";
import { renderNumber } from "@openfront/engine-lib/Format";
import { EventBus } from "@openfront/shared/EventBus";
import { html, LitElement, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import { Controller } from "../../Controller";
import { SendResearchIntentEvent } from "../../Transport";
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

  private startResearch(id: ResearchId) {
    this.eventBus?.emit(new SendResearchIntentEvent(id));
  }

  render() {
    if (!this.visible || this.game.inSpawnPhase()) return nothing;
    const me = this.me();
    const view = me?.endless();
    if (!me || !view) return nothing;

    const unrest = Math.round(view.unrest);
    const supplied = Math.round(view.supplied * 100);
    const over = Math.round(view.overextension * 100);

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
        ${this.renderEconomy(me)}
        <div class="mt-1 grid grid-cols-3 gap-1 text-xs">
          ${this.stat(
            translateText("endless.panel.unrest"),
            `${unrest} %`,
            unrest >= 80
              ? "text-red-400"
              : unrest >= 50
                ? "text-amber-300"
                : "text-green-300",
            translateText("endless.panel.hint_unrest"),
          )}
          ${this.stat(
            translateText("endless.panel.supplied"),
            `${supplied} %`,
            supplied < 60
              ? "text-red-400"
              : supplied < 85
                ? "text-amber-300"
                : "text-green-300",
            translateText("endless.panel.hint_supply"),
          )}
          ${this.stat(
            translateText("endless.panel.overextension"),
            `${over} %`,
            over > 50
              ? "text-red-400"
              : over > 0
                ? "text-amber-300"
                : "text-green-300",
            translateText("endless.panel.hint_overextension"),
          )}
        </div>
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

  private stat(label: string, value: string, color: string, hint: string) {
    return html`
      <div class="rounded bg-black/30 px-1 py-0.5 text-center" title=${hint}>
        <div class="opacity-70 truncate">${label}</div>
        <div class="font-bold ${color}">${value}</div>
      </div>
    `;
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
