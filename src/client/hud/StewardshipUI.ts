// Správa země v UI: řádek s úkolem státu a vlivy událostí (v panelu Říše)
// a karta události s volbami nad mapou. Čísla a pravidla jsou v
// EndlessRules (stejně jako v enginu), texty v resources/lang.

import {
  choiceGold,
  ENDLESS,
  EventChoiceData,
  eventData,
  goalAt,
  goalProgress,
} from "@openfront/engine-lib/configuration/EndlessRules";
import { renderNumber } from "@openfront/engine-lib/Format";
import { EventBus } from "@openfront/shared/EventBus";
import { html, nothing, render, TemplateResult } from "lit";
import { SendEventChoiceIntentEvent } from "../Transport";
import { translateText } from "../Utils";
import { GameView, PlayerView } from "../view";
import { icon } from "./EndlessIcons";

const TICKS_PER_SECOND = 10;

type Tip = (text: string) => (e: Event) => void;

function signed(n: number): string {
  return n > 0 ? `+${n}` : `−${Math.abs(n)}`;
}

function pct(factor: number): string {
  return `${signed(Math.round((factor - 1) * 100))} %`;
}

function goalLabel(id: string, target: number, kind: string): string {
  const n =
    kind === "gdp" ? renderNumber(target) : target.toLocaleString("cs-CZ");
  return translateText(`endless.goal.${id}`, { n });
}

/** Řádek úkolu státu s průběhem a odměnou + aktivní vlivy událostí. */
export function renderGoalRow(
  game: GameView,
  me: PlayerView,
  tipOn: Tip,
  tipOff: () => void,
): TemplateResult {
  const st = me.stewardship();
  const goal = goalAt(st.goal);
  const minerals = game.mineralMap();
  const have = goalProgress(me, goal, (t) => minerals.isDeposit(t));
  const progress = Math.max(0, Math.min(1, have / goal.target));
  const label = goalLabel(goal.id, goal.target, goal.kind);
  const shown =
    goal.kind === "gdp"
      ? `${renderNumber(have)}/${renderNumber(goal.target)}`
      : `${Math.min(have, goal.target)}/${goal.target}`;
  const tip = [
    translateText("endless.panel.goal"),
    label,
    translateText("endless.panel.goal_reward", {
      gold: renderNumber(goal.reward),
    }),
    translateText("endless.panel.goal_hint"),
  ].join("\n");
  const now = game.ticks();
  return html`
    <div
      class="mt-1 rounded bg-black/30 px-1.5 py-1"
      data-endless-goal=${goal.id}
      @mouseenter=${tipOn(tip)}
      @mouseleave=${tipOff}
    >
      <div class="flex items-center justify-between gap-2 text-xs">
        <span class="flex min-w-0 items-center gap-1 font-bold text-sky-300">
          ${icon("goal", 13)}
          <span class="truncate text-white">${label}</span>
        </span>
        <span
          class="flex items-center gap-0.5 whitespace-nowrap text-yellow-300"
        >
          ${icon("taxation", 12)} ${renderNumber(goal.reward)}
        </span>
      </div>
      <div class="mt-0.5 flex items-center gap-1.5 text-[11px]">
        <div class="h-1.5 flex-1 rounded bg-black/40">
          <div
            class="h-1.5 rounded bg-sky-400"
            style="width: ${Math.round(progress * 100)}%"
          ></div>
        </div>
        <span class="text-white/70">${shown}</span>
      </div>
      ${
        st.modifiers.length === 0
          ? nothing
          : html`<div class="mt-1 flex flex-wrap gap-1">
              ${st.modifiers.map((m) => {
                const secs = Math.max(
                  0,
                  Math.round((m.until - now) / TICKS_PER_SECOND),
                );
                const good = m.gold >= 1;
                return html`<span
                  class="flex items-center gap-0.5 rounded px-1 text-[11px] ${
                    good
                      ? "bg-green-500/20 text-green-300"
                      : "bg-red-500/20 text-red-300"
                  }"
                  @mouseenter=${tipOn(
                    translateText("endless.panel.modifier", {
                      name: translateText(`endless.event.${m.id}.title`),
                      pct: pct(m.gold),
                      s: secs,
                    }),
                  )}
                  @mouseleave=${tipOff}
                  >${icon("growth", 11)} ${pct(m.gold)} ·
                  ${Math.ceil(secs / 60)} min</span
                >`;
              })}
            </div>`
      }
    </div>
  `;
}

// ---------------------------------------------------------------------------
// Karta události nad mapou
// ---------------------------------------------------------------------------

let host: HTMLDivElement | null = null;
/** Událost, u které už hráč zvolil (do příchodu odpovědi se nezobrazí). */
let chosen: string | null = null;

function effects(me: PlayerView, c: EventChoiceData): TemplateResult[] {
  const out: TemplateResult[] = [];
  const gold = choiceGold(me, c);
  if (gold !== 0) {
    out.push(
      html`<span
        class="flex items-center gap-0.5 ${
          gold > 0 ? "text-yellow-300" : "text-red-300"
        }"
        >${icon("taxation", 12)}
        ${gold > 0 ? "+" : "−"}${renderNumber(Math.abs(gold))}</span
      >`,
    );
  }
  if (c.unrest) {
    out.push(
      html`<span
        class="flex items-center gap-0.5 ${
          c.unrest > 0 ? "text-red-300" : "text-green-300"
        }"
        >${icon("unrest", 12)} ${signed(c.unrest)} %</span
      >`,
    );
  }
  if (c.modifier) {
    out.push(
      html`<span
        class="flex items-center gap-0.5 ${
          c.modifier.gold >= 1 ? "text-green-300" : "text-red-300"
        }"
        >${icon("growth", 12)}
        ${translateText("endless.event.effect_income", {
          pct: pct(c.modifier.gold),
          min: Math.round(c.modifier.ticks / TICKS_PER_SECOND / 60),
        })}</span
      >`,
    );
  }
  if (c.troops) {
    out.push(
      html`<span class="flex items-center gap-0.5 text-sky-300"
        >${icon("troops", 12)}
        ${translateText("endless.event.effect_troops", {
          pct: `+${Math.round(c.troops * 100)} %`,
        })}</span
      >`,
    );
  }
  if (c.research) {
    out.push(
      html`<span class="flex items-center gap-0.5 text-violet-300"
        >${icon("research", 12)}
        ${translateText("endless.event.effect_research", {
          pct: `${Math.round(c.research * 100)} %`,
        })}</span
      >`,
    );
  }
  if (out.length === 0) {
    out.push(
      html`<span class="text-white/50"
        >${translateText("endless.event.no_effect")}</span
      >`,
    );
  }
  return out;
}

/** Překreslí kartu události (volá panel Říše při každém ticku). */
export function updateEventCard(
  game: GameView,
  me: PlayerView | null,
  eventBus: EventBus | undefined,
  goTo: (tile: number) => void,
): void {
  const ev = me?.stewardship().event ?? null;
  const data = ev ? eventData(ev.id) : undefined;
  const key = ev ? `${ev.id}:${ev.expiresAt}` : null;
  if (me === null || ev === null || data === undefined || key === chosen) {
    if (host !== null) render(nothing, host);
    return;
  }
  if (host === null) {
    host = document.createElement("div");
    document.body.appendChild(host);
  }
  const left = Math.max(0, ev.expiresAt - game.ticks());
  const total = ENDLESS.events.decideTicks;
  const lastChoice = data.choices[data.choices.length - 1];
  const choose = (i: number) => {
    chosen = key;
    eventBus?.emit(new SendEventChoiceIntentEvent(i));
    if (host !== null) render(nothing, host);
  };
  render(
    html`<div
      class="fixed left-1/2 top-[136px] z-[2500] w-[380px] max-w-[92vw] -translate-x-1/2 rounded-xl border border-amber-300/50 bg-slate-950/95 p-3 text-white shadow-2xl"
      data-endless-event=${ev.id}
    >
      <div class="flex items-center gap-2 text-base font-bold text-amber-300">
        ${icon("event", 18)}
        <span class="flex-1"
          >${translateText(`endless.event.${ev.id}.title`)}</span
        >
        ${
          ev.tile !== null
            ? html`<button
                class="rounded border border-white/20 p-1 text-white hover:bg-white/10"
                data-event-goto
                @click=${() => goTo(ev.tile!)}
              >
                ${icon("pin", 14)}
              </button>`
            : nothing
        }
      </div>
      <div class="mt-1 text-sm leading-snug text-white/85">
        ${translateText(`endless.event.${ev.id}.text`)}
      </div>
      <div class="mt-2 h-1 rounded bg-black/40">
        <div
          class="h-1 rounded bg-amber-400"
          style="width: ${Math.round((Math.min(left, total) / total) * 100)}%"
        ></div>
      </div>
      <div class="mt-2 grid gap-1.5">
        ${data.choices.map((c, i) => {
          const gold = choiceGold(me, c);
          const affordable = gold >= 0 || me.gold() >= BigInt(-gold);
          return html`<button
            class="rounded-lg border border-white/15 bg-white/5 px-2 py-1.5 text-left hover:border-amber-300/60 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
            data-event-choice=${i}
            ?disabled=${!affordable}
            @click=${() => choose(i)}
          >
            <div class="text-sm font-bold">
              ${translateText(`endless.event.${ev.id}.${c.id}`)}
            </div>
            <div class="mt-0.5 flex flex-wrap gap-x-2.5 gap-y-0.5 text-xs">
              ${effects(me, c)}
            </div>
          </button>`;
        })}
      </div>
      <div class="mt-1.5 text-[11px] text-white/50">
        ${translateText("endless.event.auto", {
          s: Math.ceil(left / TICKS_PER_SECOND),
          choice: translateText(`endless.event.${ev.id}.${lastChoice.id}`),
        })}
      </div>
    </div>`,
    host,
  );
}
