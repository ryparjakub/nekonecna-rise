import{$c as e,Bc as t,Do as n,Xn as r,Zn as i,_i as a,_o as o,dl as s,po as c,ps as l,ro as u,so as d,ul as f,uo as p,wo as m,xo as h,y as g,yo as _}from"./index-TXiCjxtU.js";var v=1e4;async function y(t,n={}){let r=await c();if(!r)return p()?`unreachable`:`signed_out`;let i=await fetch(`${e()}${t}`,{...n,headers:{...n.headers,Authorization:`Bearer ${r.jwt}`},signal:AbortSignal.timeout(v)});return i.status===401?(u(r.claims.sub)&&await d(),`signed_out`):i}var b=[`pattern`,`title`,`bundle`];function x(e){try{let t=new URL(e);return t.protocol===`https:`&&(t.hostname===`tiltify.com`||t.hostname.endsWith(`.tiltify.com`))}catch{return!1}}function S(e){return e.has(`bundle`)&&e.add(`pattern`).add(`title`),e.has(`pattern`)&&e.has(`title`)&&e.add(`bundle`),e}function C(e){let t=e=>new Set(e.map(e=>e.tier).filter(e=>b.includes(e))),n=S(t(e.granted)),r=S(new Set([...n,...t(e.pending)]));for(let e of n)r.delete(e);return{received:n,pending:r}}async function w(){try{let e=await y(`/jinglejam/rewards/@me`);if(e===`signed_out`)return{kind:`signed_out`};if(e===`unreachable`)return{kind:`error`};if(!e.ok)return console.error(`getMyPackRewards: request failed`,e.status),{kind:`error`};let t=f.safeParse(await e.json());return t.success?{kind:`ok`,...C(t.data)}:(console.error(`getMyPackRewards: Zod validation failed`,t.error),{kind:`error`})}catch(e){return console.error(`getMyPackRewards: request failed`,e),{kind:`error`}}}async function T(e){try{let t=await y(`/jinglejam/relay`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({tier:e})});if(t===`signed_out`)return{kind:`signed_out`};if(t===`unreachable`)return{kind:`error`};if(t.status===409)return{kind:`unavailable`};if(t.status===429)return(await t.json().catch(()=>null))?.reason===`too_many_links`?{kind:`too_many`}:(console.error(`startPackRelay: rate limited`),{kind:`error`});if(t.status===502)return{kind:`tiltify`};if(!t.ok)return console.error(`startPackRelay: request failed`,t.status),{kind:`error`};let n=s.safeParse(await t.json());return!n.success||!x(n.data.url)?(console.error(`startPackRelay: unexpected response`),{kind:`error`}):{kind:`ok`,url:n.data.url}}catch(e){return console.error(`startPackRelay: request failed`,e),{kind:`error`}}}var E=[`pattern`,`title`,`bundle`],D=15e3,O=30*6e4,k=class extends i{constructor(...e){super(...e),this.tiers=[],this.status={kind:`loading`},this.busy=null,this.notice=null,this.blockedUrl=null,this.waiting=new Map,this.thanks=null,this.poll=null,this.request=0,this.session=0,this.onFocus=()=>{this.status.kind!==`signed_out`&&this.load()},this.onSessionChange=()=>this.reset(),this.onPoll=()=>{let e=Date.now(),t=new Map([...this.waiting].filter(([,t])=>t.until>e));t.size!==this.waiting.size&&(this.waiting=t,this.syncPoll()),t.size>0&&this.load()}}modalConfig(){return{maxWidth:`520px`}}renderHeaderSlot(){return r({title:l(`jingle_jam.pack_title`),onBack:()=>this.close(),ariaLabel:l(`common.back`)})}onOpen(e){let t=e?.tiers??[];this.tiers=[...t].sort((e,t)=>E.indexOf(e.id)-E.indexOf(t.id)),this.reset(),window.addEventListener(`focus`,this.onFocus),window.addEventListener(`session-reauth`,this.onSessionChange,{capture:!0}),window.addEventListener(`session-cleared`,this.onSessionChange,{capture:!0})}onClose(){window.removeEventListener(`focus`,this.onFocus),window.removeEventListener(`session-reauth`,this.onSessionChange,{capture:!0}),window.removeEventListener(`session-cleared`,this.onSessionChange,{capture:!0}),this.request++,this.session++,this.stopWaiting()}reset(){this.session++,this.busy=null,this.notice=null,this.blockedUrl=null,this.thanks=null,this.stopWaiting(),this.status={kind:`loading`},this.load()}stopWaiting(){this.waiting=new Map,this.syncPoll()}setWaiting(e,t,n=!1){let r=new Map(this.waiting);t===null?r.delete(e):r.set(e,{url:t,until:Date.now()+O,known:n}),this.waiting=r,this.syncPoll()}syncPoll(){this.waiting.size>0&&this.poll===null?this.poll=setInterval(this.onPoll,D):this.waiting.size===0&&this.poll!==null&&(clearInterval(this.poll),this.poll=null)}async load(){let e=++this.request,t=await w();e===this.request&&(t.kind===`error`&&this.status.kind===`ok`||(this.status=t,t.kind===`signed_out`&&this.stopWaiting(),t.kind===`ok`&&this.thankFor(t.received)))}thankFor(e){let t=[],n=!1,r=new Map(this.waiting);for(let[i,a]of this.waiting)e.has(i)?(r.delete(i),n=!0,a.known&&t.push(i)):a.known||r.set(i,{...a,known:!0});if(this.waiting=r,this.syncPoll(),n&&a(),t.length===0)return;let i=new Set(t);this.thanks!==null&&i.add(this.thanks),this.thanks=i.has(`bundle`)||i.has(`pattern`)&&i.has(`title`)?`bundle`:[...i][0]}async donate(e){if(this.busy!==null)return;let n=t(),r=n?null:window.open(``,`_blank`);r&&(r.opener=null);let i=this.session,a=this.status.kind===`ok`;this.busy=e,this.notice=null,this.blockedUrl=null;let o=await T(e);if(i!==this.session){r?.close();return}if(this.busy=null,o.kind===`ok`){n?window.open(o.url,`_blank`,`noopener,noreferrer`):r&&!r.closed?r.location.href=o.url:this.blockedUrl=o.url,this.setWaiting(e,o.url,a);return}switch(r?.close(),o.kind){case`signed_out`:this.request++,this.status={kind:`signed_out`},this.stopWaiting();return;case`unavailable`:this.notice=`pack_error_unavailable`;return;case`tiltify`:this.notice=`pack_error_tiltify`;return;case`too_many`:this.notice=`pack_error_too_many`;return;default:this.notice=`pack_error_failed`}}openInventory(){this.close(),window.showPage?.(`page-inventory`)}signIn(){this.close(),window.showPage?.(`page-account`)}inLobby(){return[`join-lobby-modal`,`host-lobby-modal`].some(e=>document.querySelector(e)?.isOpen?.()===!0)}updated(e){super.updated(e),e.has(`thanks`)&&this.thanks!==null&&this.querySelector(`.jj-pack-thanks h2`)?.focus()}renderBody(){if(this.thanks!==null)return this.renderThanks(this.thanks);let e=this.status;return n`
      <div class="flex flex-col gap-5 p-6 text-white">
        <p class="text-sm text-white/80">
          ${l(`jingle_jam.pack_intro`)}
        </p>
        ${e.kind===`signed_out`?this.renderSignIn():m}
        <ul
          class="jj-pack-tiers flex flex-col gap-2"
          data-state="${e.kind}"
          aria-busy="${e.kind===`loading`||this.busy!==null}"
        >
          ${this.tiers.map(e=>this.renderTier(e))}
        </ul>
        ${this.renderNotice()}
        <p class="jj-pack-statement m-0 text-xs leading-snug text-white/60">
          ${l(`jingle_jam.charity_statement`)}
        </p>
        <p
          class="jj-pack-note rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/60"
        >
          ${l(`jingle_jam.pack_note`)}
        </p>
      </div>
    `}renderThanks(e){return n`
      <div
        class="jj-pack-thanks flex flex-col items-center gap-4 p-6 text-center text-white"
        data-tier="${e}"
      >
        <span
          class="flex size-12 items-center justify-center rounded-full bg-emerald-400/15 text-2xl text-emerald-400"
          aria-hidden="true"
          >✓</span
        >
        <h2 class="text-xl font-bold outline-none" tabindex="-1">
          ${l(`jingle_jam.pack_thanks_heading`)}
        </h2>
        <p class="text-sm text-white/85">
          ${l(`jingle_jam.pack_thanks_${e}`)}
        </p>
        <p class="text-xs text-white/60">
          ${l(e===`bundle`?`jingle_jam.pack_thanks_inventory_both`:`jingle_jam.pack_thanks_inventory_one`)}
        </p>
        <div class="flex flex-wrap justify-center gap-2">
          ${this.inLobby()?m:n`<button
                  type="button"
                  class="jj-pack-open-inventory rounded-lg bg-blue-600 px-5 py-2 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-blue-500 cursor-pointer"
                  @click=${()=>this.openInventory()}
                >
                  ${l(`jingle_jam.pack_open_inventory`)}
                </button>`}
          <button
            type="button"
            class="jj-pack-done rounded-lg border border-white/20 px-5 py-2 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/10 cursor-pointer"
            @click=${()=>this.thanks=null}
          >
            ${l(`jingle_jam.pack_done`)}
          </button>
        </div>
      </div>
    `}renderSignIn(){let e=this.inLobby();return n`<div
      class="jj-pack-sign-in-box flex flex-col gap-2 rounded-xl border border-cyber-yellow/30 bg-cyber-yellow/[0.05] px-4 py-3"
    >
      <span class="text-sm text-white/80"
        >${l(e?`jingle_jam.pack_sign_in_lobby`:`jingle_jam.pack_sign_in_prompt`)}</span
      >
      ${e?m:n`<button
              type="button"
              class="jj-pack-sign-in self-start rounded-lg bg-blue-600 px-5 py-2 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-blue-500 cursor-pointer"
              @click=${()=>this.signIn()}
            >
              ${l(`main.sign_in`)}
            </button>`}
    </div>`}renderTier(e){let t=this.status,r=t.kind===`ok`&&t.received.has(e.id),i=t.kind===`ok`&&t.pending.has(e.id),a=e.id===`bundle`&&t.kind===`ok`&&!r&&!i&&[`pattern`,`title`].some(e=>t.received.has(e)||t.pending.has(e)),o=g(e.amountPence),s=l(`jingle_jam.pack_tier_${e.id}`),c=this.waiting.get(e.id),u=m,d=m;if(r)u=n`<span
        class="jj-pack-received shrink-0 rounded-sm bg-emerald-400/90 px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-surface"
        >${l(`jingle_jam.pack_received`)}</span
      >`;else if(i)d=this.renderProgress(`jj-pack-pending`,`pack_confirming`);else if(c)d=n`${this.renderProgress(`jj-pack-waiting`,`pack_waiting`)}
        <span class="flex flex-wrap gap-x-4 gap-y-1 pl-6 text-xs">
          ${x(c.url)?n`<a
                  href="${c.url}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="jj-pack-reopen font-bold text-cyber-yellow underline"
                  aria-label="${l(`jingle_jam.pack_open_tiltify_again_aria`,{tier:s})}"
                  >${l(`jingle_jam.pack_open_tiltify_again`)}</a
                >`:m}
          <button
            type="button"
            class="jj-pack-cancel text-white/60 underline hover:text-white cursor-pointer"
            aria-label="${l(`jingle_jam.pack_cancel_waiting_aria`,{tier:s})}"
            @click=${()=>this.setWaiting(e.id,null)}
          >
            ${l(`common.cancel`)}
          </button>
        </span>`;else{let r=t.kind===`signed_out`||t.kind===`loading`||this.busy!==null;u=n`<button
        type="button"
        class="jj-pack-donate h-9 min-w-[124px] shrink-0 rounded-lg bg-[#e5484d] px-3 text-xs font-bold uppercase tracking-wider whitespace-nowrap text-white transition-colors hover:bg-[#f0595e] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        aria-label="${l(`jingle_jam.pack_donate_tier_aria`,{amount:o,tier:s})}"
        ?disabled=${r}
        @click=${()=>void this.donate(e.id)}
      >
        ${l(this.busy===e.id?`jingle_jam.pack_opening`:`jingle_jam.pack_donate_tier`,{amount:o})}
      </button>`}return n`<li
      class="jj-pack-tier flex flex-col rounded-lg border px-3 py-2.5 ${r?`border-emerald-400/40 bg-emerald-400/[0.06]`:`border-white/10 bg-white/[0.04]`}"
      data-tier="${e.id}"
    >
      <div class="flex items-center gap-3">
        <span class="min-w-0 flex-1 leading-tight">
          <b class="block text-sm"
            >${s}
            <span class="tabular-nums text-cyber-yellow">${o}</span></b
          >
          <span class="text-xs text-white/60"
            >${l(`jingle_jam.pack_tier_${e.id}_desc`)}</span
          >
          ${a?n`<span
                  class="jj-pack-partial block text-xs text-cyber-yellow/90"
                  >${l(`jingle_jam.pack_bundle_partial`)}</span
                >`:m}
        </span>
        ${u}
      </div>
      <div aria-live="polite">
        ${d===m?m:n`<div class="mt-2 flex flex-col gap-1">${d}</div>`}
      </div>
    </li>`}renderProgress(e,t){return n`<span
      class="${e} flex items-center gap-2 text-sm text-cyber-yellow"
    >
      <span
        class="size-4 shrink-0 animate-spin rounded-full border-2 border-cyber-yellow/30 border-t-cyber-yellow"
        aria-hidden="true"
      ></span>
      ${l(`jingle_jam.${t}`)}
    </span>`}renderNotice(){if(this.blockedUrl)return n`<div
        class="jj-pack-blocked flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/80"
        role="status"
      >
        <span>${l(`jingle_jam.pack_popup_blocked`)}</span>
        <a
          href="${this.blockedUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="font-bold text-cyber-yellow underline"
          @click=${()=>this.blockedUrl=null}
          >${l(`jingle_jam.pack_open_tiltify`)}</a
        >
      </div>`;let e=[];return this.notice&&e.push(l(`jingle_jam.${this.notice}`)),this.status.kind===`error`&&e.push(l(`jingle_jam.pack_status_error`)),e.length===0?m:n`<div
      class="jj-pack-notice flex flex-col gap-1 rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-sm text-white/85"
      role="alert"
    >
      ${e.map(e=>n`<span>${e}</span>`)}
    </div>`}};o([_()],k.prototype,`tiers`,void 0),o([_()],k.prototype,`status`,void 0),o([_()],k.prototype,`busy`,void 0),o([_()],k.prototype,`notice`,void 0),o([_()],k.prototype,`blockedUrl`,void 0),o([_()],k.prototype,`waiting`,void 0),o([_()],k.prototype,`thanks`,void 0),k=o([h(`jj-pack-modal`)],k);export{k as JingleJamPackModal};