import{Ao as e,B as t,Co as n,Do as r,Eo as i,J as a,Mo as o,No as s,Oo as c,Q as l,R as u,W as d,Z as f,et as p,it as m,nt as h,q as g,ys as _,z as v}from"./index-DWDyjfBm.js";var y=[`#bef264`,`#bef264`],b=30,x=class extends c{constructor(...e){super(...e),this.view={kind:`hidden`},this.gameType=null}createRenderRoot(){return this}frame(e,t){return s`<section
      data-past-xp
      data-past-xp-state=${t}
      class="mt-4 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] px-4 py-3.5 text-left text-white sm:px-[18px]"
      aria-live="polite"
    >
      ${e}
    </section>`}heading(e=``){return s`<div
      class="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-200/55 ${e}"
    >
      ${_(`progression.xp_heading`)}
    </div>`}renderNote(e,t,n,r){return this.frame(s`<div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        ${this.heading(`flex-none`)}
        <div
          class="flex min-w-0 flex-[1_1_240px] items-center gap-2 text-sm ${r}"
        >
          ${e}
          <span data-past-xp-note>${t}</span>
        </div>
      </div>`,n)}renderCalculating(){return this.renderNote(s`<span
        class="size-4 flex-none animate-spin rounded-full border-2 border-white/30 border-t-white/85"
        aria-hidden="true"
      ></span>`,_(`progression.calculating`),`calculating`,`text-white/70`)}circledIcon(e){return s`<svg
      viewBox="0 0 18 18"
      class="size-[18px] flex-none ${e===`info`?`text-white/40`:`text-white/30`}"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="8" stroke-width="1.5" />
      ${e===`info`?o`<path d="M9 8v5" stroke-width="1.8" stroke-linecap="round" />
            <circle
              cx="9"
              cy="5.3"
              r="1.05"
              fill="currentColor"
              stroke="none"
            />`:o`<path d="M5.5 9h7" stroke-width="1.8" stroke-linecap="round" />`}
    </svg>`}signed(e){return _(e<0?`progression.xp_minus`:`progression.xp_plus`,{xp:u(Math.abs(e))})}badge(e,t,n=!1){return s`<level-badge
      class="inline-block align-middle"
      .level=${e}
      .prestige=${t}
      .legend=${n}
      .size=${b}
    ></level-badge>`}renderLevel(n){let{before:r,after:i}=n,o=f(n);if(o.length===0)return s`<div
        data-past-xp-level=${i.level}
        class="flex flex-none items-center gap-2"
      >
        ${this.badge(i.level,i.prestige,i.legend)}
        <div class="leading-tight">
          <div class="text-[15px] font-extrabold">
            ${i.legend?_(`progression.legend`):_(`progression.level`,{level:i.level})}
          </div>
          <div class="text-xs tabular-nums text-white/55">
            ${t(i.xpInLevel,i.xpForNext)}
          </div>
        </div>
      </div>`;let c=o[o.length-1],l=p(n),u=o.some(e=>a(e.level));return s`<div
      data-past-xp-levelup=${c.level}
      class="flex flex-none flex-wrap items-center gap-2"
    >
      ${this.badge(r.level,r.prestige)}
      <span class="text-base font-bold text-white/45" aria-hidden="true"
        >→</span
      >
      <span
        data-past-xp-new-badge
        class="inline-grid place-items-center rounded-full ${u?`shadow-[0_0_14px_rgba(250,204,21,0.55)]`:``}"
      >
        ${this.badge(c.level,c.prestige,l&&c.level>=100)}
      </span>
      <span class="ml-1 text-[15px] font-extrabold tabular-nums">
        ${_(`progression.level_change`,{from:r.level,to:c.level})}
      </span>
      ${u?s`<span
              data-past-xp-milestone
              class="ml-1 rounded-full border border-yellow-400/45 bg-yellow-400/10 px-2 py-[3px] text-[10px] font-extrabold uppercase tracking-[0.14em] text-yellow-300"
            >
              ${_(`progression.milestone_chip`)}
            </span>`:e}
    </div>`}renderMultipliers(t){return s`${l(t.breakdown).map(t=>{let n=t.permille<1e3,r=t.key===`subscriber`?h(t.permille)?.colors??y:y;return s`<div
        data-past-xp-multiplier=${t.key}
        data-xp-tier=${t.key===`subscriber`?h(t.permille)?.tier??e:e}
        class="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[13px] leading-relaxed"
      >
        <span
          class="font-extrabold uppercase italic tracking-[0.04em] ${n?`text-sky-300`:`bg-clip-text text-transparent`}"
          style=${n?e:`background-image: linear-gradient(90deg, ${r[0]}, ${r[1]})`}
          >${v(t.key,t.permille)}</span
        >
        ${t.amount===null?e:s`<span
                data-past-xp-multiplier-amount
                class="font-extrabold tabular-nums ${n?`text-sky-300`:``}"
                style=${n?e:`color: ${r[1]}`}
                >${this.signed(t.amount)}</span
              >`}
      </div>`})}`}renderResult(t){let n=m(t.breakdown);return this.frame(s`
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          <div class="min-w-0 flex-auto">
            ${this.heading()}
            <div
              data-past-xp-total
              class="mt-0.5 text-2xl font-black leading-tight tabular-nums text-yellow-300 [text-shadow:0_0_10px_rgba(250,204,21,0.35)]"
            >
              ${_(`progression.xp_total`,{xp:u(t.breakdown.total)})}
            </div>
          </div>
          ${this.renderLevel(t)}
        </div>
        ${n.length>0?s`<div
                data-past-xp-lines
                class="mt-3 grid grid-cols-1 gap-x-7 gap-y-1 border-t border-white/[0.08] pt-2.5 sm:grid-cols-3"
              >
                ${n.map(e=>s`<div
                      data-past-xp-line=${e.key}
                      class="flex justify-between gap-3 text-[13px] leading-relaxed"
                    >
                      <span class="min-w-0 text-white/70"
                        >${_(d[e.key])}</span
                      >
                      <span class="font-bold tabular-nums text-yellow-300"
                        >${this.signed(e.amount)}</span
                      >
                    </div>`)}
              </div>`:e}
        ${this.renderMultipliers(t)}
        ${t.breakdown.leftEarly?s`<p
                data-past-xp-left-early
                class="m-0 mt-2 text-xs text-amber-300"
              >
                ${_(`progression.left_early`)}
              </p>`:e}
      `,`result`)}render(){let t=this.view;switch(t.kind){case`hidden`:return e;case`calculating`:return this.renderCalculating();case`result`:return t.data.eligible?this.renderResult(t.data):t.data.reason===`before_progression`?this.renderNote(this.circledIcon(`dash`),_(g(t.data.reason)),`before_levels`,`text-white/55`):this.renderNote(this.circledIcon(`info`),_(g(t.data.reason,this.gameType)),`ineligible`,`text-white/70`)}}};n([i({attribute:!1})],x.prototype,`view`,void 0),n([i({attribute:!1})],x.prototype,`gameType`,void 0),x=n([r(`past-game-xp-card`)],x);export{x as PastGameXpCard};