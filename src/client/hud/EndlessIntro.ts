// Úvod Nekonečné říše: krátká karta s tipy na začátku první hry. Zobrazí se
// jednou (pak si to pamatuje localStorage) a jde znovu otevřít z panelu Říše.

import { html, render } from "lit";
import { translateText } from "../Utils";
import { EndlessIconName, icon } from "./EndlessIcons";

const SEEN_KEY = "nekonecna-rise:intro-seen";

const TIPS: { icon: EndlessIconName; color: string; key: string }[] = [
  { icon: "crown", color: "text-amber-300", key: "goal" },
  { icon: "goal", color: "text-sky-300", key: "tasks" },
  { icon: "supply", color: "text-emerald-300", key: "supply" },
  { icon: "unrest", color: "text-red-300", key: "unrest" },
  { icon: "taxation", color: "text-yellow-300", key: "minerals" },
  { icon: "plane", color: "text-sky-300", key: "airport" },
  { icon: "fortification", color: "text-orange-300", key: "tools" },
  { icon: "peace", color: "text-green-300", key: "peace" },
];

let host: HTMLDivElement | null = null;

export function introSeen(): boolean {
  try {
    return localStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return true;
  }
}

export function closeIntro(): void {
  try {
    localStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Bez localStorage se úvod jen neuloží jako přečtený.
  }
  host?.remove();
  host = null;
}

export function showIntro(): void {
  if (host !== null) return;
  host = document.createElement("div");
  host.dataset.endlessIntro = "";
  host.style.cssText =
    "position:fixed;inset:0;z-index:3500;display:flex;align-items:center;" +
    "justify-content:center;background:rgba(2,6,23,.55)";
  host.addEventListener("click", (e) => {
    if (e.target === host) closeIntro();
  });
  document.body.appendChild(host);
  render(
    html`<div
      class="w-[min(560px,92vw)] max-h-[88vh] overflow-y-auto rounded-xl border border-amber-300/40 bg-slate-950/95 p-5 text-white shadow-2xl"
      role="dialog"
    >
      <div
        class="mb-3 flex items-center gap-2 text-lg font-bold text-amber-300"
      >
        ${icon("crown", 22)} ${translateText("endless.intro.title")}
      </div>
      <ul class="space-y-2.5">
        ${TIPS.map(
          (t) =>
            html`<li class="flex gap-3 text-sm leading-snug">
              <span class="mt-0.5 ${t.color}">${icon(t.icon, 20)}</span>
              <span>
                <b class="text-white"
                  >${translateText(`endless.intro.${t.key}_title`)}</b
                >
                <span class="text-white/80"
                  >${translateText(`endless.intro.${t.key}`)}</span
                >
              </span>
            </li>`,
        )}
      </ul>
      <div class="mt-4 flex justify-end">
        <button
          class="rounded-lg bg-amber-400 px-4 py-1.5 text-sm font-bold text-black hover:bg-amber-300"
          data-intro-ok
          @click=${closeIntro}
        >
          ${translateText("endless.intro.ok")}
        </button>
      </div>
    </div>`,
    host,
  );
}
